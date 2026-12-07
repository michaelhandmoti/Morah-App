import { prisma } from "@/lib/prisma";
import { EscrowStatus, LedgerEntryType, OrderStatus } from "@/generate/prism";
import { releaseSubOrderEscrow } from "@/lib/morah-escrow";

export async function openSubOrderDispute(params: {
  subOrderId: string;
  buyerId: string;
  reason: string;
  details: string;
}) {
  const cleanReason = params.reason.trim();
  const cleanDetails = params.details.trim();

  if (!cleanReason) {
    throw new Error("Dispute reason is required");
  }
  if (!cleanDetails) {
    throw new Error("Dispute details are required");
  }

  return prisma.$transaction(
    async (tx) => {
      const subOrder = await tx.subOrder.findUnique({
        where: { id: params.subOrderId },
        include: {
          order: {
            select: {
              buyerId: true,
              isPaid: true,
            },
          },
          disputes: {
            where: { isResolved: false },
            select: { id: true },
          },
        },
      });

      if (!subOrder) {
        throw new Error("SubOrder not found");
      }

      if (subOrder.order.buyerId !== params.buyerId) {
        throw new Error("Unauthorized to open a dispute on this sub-order");
      }

      if (!subOrder.order.isPaid) {
        throw new Error("Cannot dispute an unpaid order");
      }

      if (subOrder.escrowStatus === EscrowStatus.RELEASED) {
        throw new Error(
          "Cannot dispute a sub-order after escrow has been released",
        );
      }

      if (subOrder.escrowStatus === EscrowStatus.REFUNDED) {
        throw new Error("Cannot dispute an already refunded sub-order");
      }

      if (subOrder.disputes.length > 0) {
        throw new Error("An open dispute already exists for this sub-order");
      }

      const dispute = await tx.dispute.create({
        data: {
          subOrderId: subOrder.id,
          reason: cleanReason,
          details: cleanDetails,
          isResolved: false,
        },
      });

      const updatedSubOrder = await tx.subOrder.update({
        where: { id: subOrder.id },
        data: {
          status: OrderStatus.DISPUTED,
          escrowStatus: EscrowStatus.DISPUTED,
        },
      });

      return { dispute, subOrder: updatedSubOrder };
    },
    {
      maxWait: 10000,
      timeout: 20000,
    },
  );
}

export async function resolveSubOrderDispute(params: {
  subOrderId: string;
  outcome: "RELEASE_TO_VENDOR" | "REFUND_BUYER";
  resolution: string;
  buyerId?: string;
}) {
  const cleanResolution = params.resolution.trim();
  if (!cleanResolution) {
    throw new Error("Resolution notes are required");
  }

  if (params.outcome === "RELEASE_TO_VENDOR") {
    if (!params.buyerId) {
      throw new Error("buyerId is required to release escrow to vendor");
    }

    const released = await releaseSubOrderEscrow({
      subOrderId: params.subOrderId,
      buyerId: params.buyerId,
    });

    await prisma.dispute.updateMany({
      where: {
        subOrderId: params.subOrderId,
        isResolved: false,
      },
      data: {
        isResolved: true,
        resolution: cleanResolution,
        resolvedAt: new Date(),
      },
    });

    return { outcome: "RELEASE_TO_VENDOR" as const, subOrder: released };
  }

  return prisma.$transaction(
    async (tx) => {
      const subOrder = await tx.subOrder.findUnique({
        where: { id: params.subOrderId },
        include: {
          order: {
            select: {
              orderNumber: true,
              isPaid: true,
            },
          },
          disputes: {
            where: { isResolved: false },
            select: { id: true },
          },
        },
      });

      if (!subOrder) {
        throw new Error("SubOrder not found");
      }

      if (!subOrder.order.isPaid) {
        throw new Error("Cannot refund an unpaid order");
      }

      if (subOrder.escrowStatus === EscrowStatus.RELEASED) {
        throw new Error("Cannot refund escrow that has already been released");
      }

      if (subOrder.escrowStatus === EscrowStatus.REFUNDED) {
        throw new Error("Escrow has already been refunded");
      }

      const resolvedAt = new Date();

      await tx.dispute.updateMany({
        where: {
          subOrderId: subOrder.id,
          isResolved: false,
        },
        data: {
          isResolved: true,
          resolution: cleanResolution,
          resolvedAt,
        },
      });

      await tx.walletLedger.create({
        data: {
          vendorId: subOrder.vendorId,
          subOrderId: subOrder.id,
          type: LedgerEntryType.REFUND_DEBIT,
          amountKobo: subOrder.vendorPayoutKobo,
          description: `Dispute refunded for order ${subOrder.order.orderNumber}: ${cleanResolution}`,
          reference: `REFUND:${subOrder.id}`,
        },
      });

      await tx.vendor.update({
        where: { id: subOrder.vendorId },
        data: {
          pendingEscrowKobo: {
            decrement: subOrder.vendorPayoutKobo,
          },
        },
      });

      const updatedSubOrder = await tx.subOrder.update({
        where: { id: subOrder.id },
        data: {
          status: OrderStatus.CANCELLED,
          escrowStatus: EscrowStatus.REFUNDED,
        },
      });

      return { outcome: "REFUND_BUYER" as const, subOrder: updatedSubOrder };
    },
    {
      maxWait: 10000,
      timeout: 20000,
    },
  );
}
