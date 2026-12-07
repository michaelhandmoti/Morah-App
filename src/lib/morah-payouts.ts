import { prisma } from "@/lib/prisma";
import { LedgerEntryType } from "@/generate/prism";

interface PaystackTransferResponse {
  status: boolean;
  message: string;
  data?: {
    transfer_code: string;
    reference: string;
    status: string;
  };
}

async function triggerPaystackTransfer(params: {
  recipientCode: string;
  amountKobo: bigint;
  reference: string;
  reason: string;
}): Promise<PaystackTransferResponse["data"] | null> {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return null;
  }

  const response = await fetch("https://api.paystack.co/transfer", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      source: "balance",
      amount: params.amountKobo.toString(),
      recipient: params.recipientCode,
      reference: params.reference,
      reason: params.reason,
    }),
  });

  const json = (await response.json()) as PaystackTransferResponse;
  if (!response.ok || !json.status || !json.data) {
    throw new Error(json.message || "Paystack transfer failed");
  }

  return json.data;
}

export async function requestVendorPayout(params: {
  vendorId: string;
  actorUserId: string;
  amountKobo: bigint;
  note?: string;
}) {
  if (params.amountKobo <= BigInt(0)) {
    throw new Error("Withdrawal amount must be greater than zero");
  }

  const vendor = await prisma.vendor.findUnique({
    where: { id: params.vendorId },
    select: {
      id: true,
      userId: true,
      storeName: true,
      availableBalanceKobo: true,
      paystackRecipient: true,
    },
  });

  if (!vendor) {
    throw new Error("Vendor not found");
  }

  if (vendor.userId !== params.actorUserId) {
    throw new Error("Unauthorized to withdraw funds for this vendor");
  }

  if (vendor.availableBalanceKobo < params.amountKobo) {
    throw new Error("Insufficient available balance for withdrawal");
  }

  const reference = `PAYOUT_${vendor.id}_${Date.now()}`;
  const cleanNote = params.note?.trim() || "Vendor balance withdrawal";

  const transferData = vendor.paystackRecipient
    ? await triggerPaystackTransfer({
        recipientCode: vendor.paystackRecipient,
        amountKobo: params.amountKobo,
        reference,
        reason: `${vendor.storeName}: ${cleanNote}`,
      })
    : null;

  const result = await prisma.$transaction(
    async (tx) => {
      const debited = await tx.vendor.updateMany({
        where: {
          id: vendor.id,
          availableBalanceKobo: { gte: params.amountKobo },
        },
        data: {
          availableBalanceKobo: { decrement: params.amountKobo },
        },
      });

      if (debited.count === 0) {
        throw new Error("Insufficient available balance for withdrawal");
      }

      const ledgerEntry = await tx.walletLedger.create({
        data: {
          vendorId: vendor.id,
          type: LedgerEntryType.PAYOUT_WITHDRAWAL,
          amountKobo: params.amountKobo,
          description: transferData?.transfer_code
            ? `${cleanNote} (Transfer ${transferData.transfer_code})`
            : cleanNote,
          reference,
        },
      });

      const updatedVendor = await tx.vendor.findUniqueOrThrow({
        where: { id: vendor.id },
        select: {
          id: true,
          availableBalanceKobo: true,
          pendingEscrowKobo: true,
        },
      });

      return {
        vendor: updatedVendor,
        ledgerEntry,
        transferCode: transferData?.transfer_code ?? null,
      };
    },
    {
      maxWait: 10000,
      timeout: 20000,
    },
  );

  return result;
}
