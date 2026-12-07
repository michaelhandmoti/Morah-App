import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyPaystackSignature } from "@/lib/morah-payments";
import { EscrowStatus, LedgerEntryType, OrderStatus } from "@/generate/prism";

interface PaystackWebhookEvent {
  event: string;
  data?: {
    reference?: string;
    amount?: number;
    currency?: string;
    status?: string;
    paid_at?: string;
  };
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-paystack-signature");

    if (!verifyPaystackSignature(rawBody, signature)) {
      return NextResponse.json(
        { error: "Invalid Paystack signature" },
        { status: 401 },
      );
    }

    const payload = JSON.parse(rawBody) as PaystackWebhookEvent;

    // Acknowledge non-charge events cleanly so Paystack stops retrying
    if (payload.event !== "charge.success") {
      return NextResponse.json({ received: true }, { status: 200 });
    }

    const reference = payload.data?.reference;
    const amountKobo = payload.data?.amount;
    const currency = payload.data?.currency;

    if (!reference || typeof amountKobo !== "number") {
      return NextResponse.json(
        { error: "Missing reference or amount in webhook payload" },
        { status: 400 },
      );
    }

    const order = await prisma.order.findUnique({
      where: { paystackRef: reference },
      include: {
        subOrders: true,
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // Idempotency guard: if already marked paid, return 200 immediately
    if (order.isPaid) {
      return NextResponse.json(
        { received: true, alreadyProcessed: true },
        { status: 200 },
      );
    }

    // Verify exact kobo amount and currency before crediting escrow
    if (
      BigInt(amountKobo) !== order.totalAmountKobo ||
      (currency && currency !== order.currency)
    ) {
      return NextResponse.json(
        { error: "Paid amount or currency mismatch" },
        { status: 400 },
      );
    }

    const paidAt = payload.data?.paid_at
      ? new Date(payload.data.paid_at)
      : new Date();

    await prisma.$transaction(async (tx) => {
      // Re-check inside transaction to prevent concurrent webhook race conditions
      const freshOrder = await tx.order.findUniqueOrThrow({
        where: { id: order.id },
        select: { isPaid: true },
      });

      if (freshOrder.isPaid) {
        return;
      }

      await tx.order.update({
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

      // Credit each vendor's escrow ledger for their respective SubOrder payout
      await tx.walletLedger.createMany({
        data: order.subOrders.map((sub) => ({
          vendorId: sub.vendorId,
          subOrderId: sub.id,
          type: LedgerEntryType.ESCROW_CREDIT,
          amountKobo: sub.vendorPayoutKobo,
          description: `Escrow held for order ${order.orderNumber}`,
          reference: `${reference}:${sub.id}:CREDIT`,
        })),
      });

      // Increment each vendor's pendingEscrowKobo balance atomically
      const payoutByVendor = new Map<string, bigint>();
      for (const sub of order.subOrders) {
        const current = payoutByVendor.get(sub.vendorId) ?? BigInt(0);
        payoutByVendor.set(sub.vendorId, current + sub.vendorPayoutKobo);
      }

      for (const [vendorId, amountKobo] of payoutByVendor.entries()) {
        await tx.vendor.update({
          where: { id: vendorId },
          data: {
            pendingEscrowKobo: {
              increment: amountKobo,
            },
          },
        });
      }
    });

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error("Paystack webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 },
    );
  }
}
