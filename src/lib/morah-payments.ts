import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { EscrowStatus, LedgerEntryType, OrderStatus } from "@/generate/prism";

export const PLATFORM_FEE_BPS = 500; // 5.00% = 500 bps out of 10,000

export interface SubOrderMoneyBreakdown {
  subtotalKobo: bigint;
  deliveryFeeKobo: bigint;
  platformFeeKobo: bigint;
  vendorPayoutKobo: bigint;
}

export function calculateSubOrderMoney(
  subtotalKobo: bigint,
  deliveryFeeKobo: bigint = BigInt(0),
  feeBps: number = PLATFORM_FEE_BPS,
): SubOrderMoneyBreakdown {
  if (subtotalKobo < BigInt(0) || deliveryFeeKobo < BigInt(0)) {
    throw new Error("Kobo amounts cannot be negative");
  }

  const platformFeeKobo = (subtotalKobo * BigInt(feeBps)) / BigInt(10_000);
  const vendorPayoutKobo = subtotalKobo + deliveryFeeKobo - platformFeeKobo;

  return {
    subtotalKobo,
    deliveryFeeKobo,
    platformFeeKobo,
    vendorPayoutKobo,
  };
}

export function verifyPaystackSignature(
  rawBody: string,
  signatureHeader: string | null,
  secretKey: string = process.env.PAYSTACK_SECRET_KEY ?? "",
): boolean {
  if (!signatureHeader || !secretKey) {
    return false;
  }

  const expectedHash = crypto
    .createHmac("sha512", secretKey)
    .update(rawBody)
    .digest("hex");

  const expectedBuffer = Buffer.from(expectedHash, "utf8");
  const actualBuffer = Buffer.from(signatureHeader, "utf8");

  if (expectedBuffer.length !== actualBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuffer, actualBuffer);
}

export interface PaystackInitializeResponse {
  status: boolean;
  message: string;
  data?: {
    authorization_url: string;
    access_code: string;
    reference: string;
  };
}

export async function initializePaystackTransaction(params: {
  email: string;
  amountKobo: bigint;
  reference: string;
  callbackUrl?: string;
  metadata?: Record<string, unknown>;
}): Promise<PaystackInitializeResponse> {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    throw new Error("PAYSTACK_SECRET_KEY is not configured");
  }

  const response = await fetch(
    "https://api.paystack.co/transaction/initialize",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: params.email,
        amount: params.amountKobo.toString(),
        reference: params.reference,
        currency: "NGN",
        callback_url: params.callbackUrl,
        metadata: params.metadata,
      }),
    },
  );

  const json = (await response.json()) as PaystackInitializeResponse;
  if (!response.ok || !json.status || !json.data) {
    throw new Error(
      json.message || "Failed to initialize Paystack transaction",
    );
  }

  return json;
}

export interface PaystackVerifyResponse {
  status: boolean;
  message: string;
  data?: {
    status: string;
    reference: string;
    amount: number;
    currency: string;
    paid_at?: string;
  };
}

export async function verifyPaystackTransaction(
  reference: string,
): Promise<PaystackVerifyResponse["data"] | null> {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    throw new Error("PAYSTACK_SECRET_KEY is not configured");
  }

  const response = await fetch(
    `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${secretKey}`,
      },
      cache: "no-store",
    },
  );

  const json = (await response.json()) as PaystackVerifyResponse;
  if (
    !response.ok ||
    !json.status ||
    !json.data ||
    json.data.status !== "success"
  ) {
    return null;
  }

  return json.data;
}

export async function markOrderPaidFromPaystack(params: {
  reference: string;
  amountKobo: number;
  currency?: string | null;
  paidAt?: Date;
}) {
  const { reference, amountKobo, currency, paidAt = new Date() } = params;

  const order = await prisma.order.findUnique({
    where: { paystackRef: reference },
    include: {
      subOrders: {
        include: {
          items: {
            include: {
              listing: {
                select: {
                  id: true,
                  type: true,
                  stock: true,
                  title: true,
                },
              },
            },
          },
        },
      },
    },
  });

  if (!order) {
    return { status: "not_found" as const, error: "Order not found" };
  }

  if (order.isPaid) {
    return { status: "already_paid" as const, order };
  }

  if (
    BigInt(amountKobo) !== order.totalAmountKobo ||
    (currency && currency !== order.currency)
  ) {
    return {
      status: "mismatch" as const,
      error: "Paid amount or currency mismatch",
    };
  }

  const updatedOrder = await prisma.$transaction(
    async (tx) => {
      const freshOrder = await tx.order.findUniqueOrThrow({
        where: { id: order.id },
        select: { isPaid: true },
      });

      if (freshOrder.isPaid) {
        return order;
      }

      for (const sub of order.subOrders) {
        for (const item of sub.items) {
          if (
            item.listing.type === "PRODUCT" &&
            typeof item.listing.stock === "number"
          ) {
            const decremented = await tx.listing.updateMany({
              where: {
                id: item.listingId,
                stock: { gte: item.quantity },
              },
              data: {
                stock: { decrement: item.quantity },
              },
            });

            if (decremented.count === 0) {
              throw new Error(
                `Insufficient stock remaining for "${item.titleSnapshot}"`,
              );
            }
          }
        }
      }

      const paidOrder = await tx.order.update({
        where: { id: order.id },
        data: {
          isPaid: true,
          paidAt,
        },
      });

      await tx.subOrder.updateMany({
        where: { orderId: order.id },
        data: {
          status: OrderStatus.PAID,
          escrowStatus: EscrowStatus.HELD,
        },
      });

      await tx.walletLedger.createMany({
        skipDuplicates: true,
        data: order.subOrders.map((sub) => ({
          vendorId: sub.vendorId,
          subOrderId: sub.id,
          type: LedgerEntryType.ESCROW_CREDIT,
          amountKobo: sub.vendorPayoutKobo,
          description: `Escrow held for order ${order.orderNumber}`,
          reference: `${reference}:${sub.id}:CREDIT`,
        })),
      });

      for (const sub of order.subOrders) {
        await tx.vendor.update({
          where: { id: sub.vendorId },
          data: {
            pendingEscrowKobo: { increment: sub.vendorPayoutKobo },
          },
        });
      }

      return paidOrder;
    },
    {
      maxWait: 10000,
      timeout: 20000,
    },
  );

  return { status: "paid" as const, order: updatedOrder };
}

export interface PaystackBankItem {
  name: string;
  code: string;
  active: boolean;
  country: string;
  currency: string;
}

export async function listNigerianBanks(): Promise<PaystackBankItem[]> {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    throw new Error("PAYSTACK_SECRET_KEY is not configured");
  }

  const response = await fetch(
    "https://api.paystack.co/bank?country=nigeria&perPage=100",
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${secretKey}`,
      },
      cache: "no-store",
    },
  );

  const json = (await response.json()) as {
    status: boolean;
    message?: string;
    data?: PaystackBankItem[];
  };

  if (!response.ok || !json.status || !Array.isArray(json.data)) {
    throw new Error(json.message || "Failed to fetch Nigerian banks");
  }

  return json.data.filter((bank) => bank.active);
}

export async function resolveBankAccount(params: {
  accountNumber: string;
  bankCode: string;
}): Promise<{ accountName: string; accountNumber: string }> {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    throw new Error("PAYSTACK_SECRET_KEY is not configured");
  }

  const url = new URL("https://api.paystack.co/bank/resolve");
  url.searchParams.set("account_number", params.accountNumber);
  url.searchParams.set("bank_code", params.bankCode);

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${secretKey}`,
    },
    cache: "no-store",
  });

  const json = (await response.json()) as {
    status: boolean;
    message?: string;
    data?: {
      account_name: string;
      account_number: string;
    };
  };

  if (!response.ok || !json.status || !json.data?.account_name) {
    throw new Error(json.message || "Could not verify bank account details");
  }

  return {
    accountName: json.data.account_name,
    accountNumber: json.data.account_number,
  };
}

export async function createPaystackTransferRecipient(params: {
  name: string;
  accountNumber: string;
  bankCode: string;
}): Promise<string> {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    throw new Error("PAYSTACK_SECRET_KEY is not configured");
  }

  const response = await fetch("https://api.paystack.co/transferrecipient", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      type: "nuban",
      name: params.name,
      account_number: params.accountNumber,
      bank_code: params.bankCode,
      currency: "NGN",
    }),
  });

  const json = (await response.json()) as {
    status: boolean;
    message?: string;
    data?: {
      recipient_code: string;
    };
  };

  if (!response.ok || !json.status || !json.data?.recipient_code) {
    throw new Error(json.message || "Failed to create Paystack recipient");
  }

  return json.data.recipient_code;
}
