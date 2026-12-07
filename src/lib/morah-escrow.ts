import { prisma } from "@/lib/prisma";
import { EscrowStatus, LedgerEntryType, OrderStatus } from "@/generate/prism";

export async function releaseSubOrderEscrow(params: {
  subOrderId: string;
  buyerId: string;
}) {
  return prisma.$transaction(
    async (tx) => {
      const subOrder = await tx.subOrder.findUnique({
        where: { id: params.subOrderId },
        include: {
          order: {
            select: {
              buyerId: true,
              orderNumber: true,
              isPaid: true,
            },
          },
          disputes: {
            where: {
              isResolved: false,
            },
            select: { id: true },
          },
        },
      });

      if (!subOrder) {
        throw new Error("SubOrder not found");
      }

      if (subOrder.order.buyerId !== params.buyerId) {
        throw new Error("Unauthorized to release escrow for this sub-order");
      }

      if (!subOrder.order.isPaid) {
        throw new Error("Order has not been paid");
      }

      if (subOrder.escrowStatus !== EscrowStatus.HELD) {
        throw new Error(
          `Cannot release escrow from status ${subOrder.escrowStatus}`,
        );
      }

      if (subOrder.disputes.length > 0) {
        throw new Error("Cannot release escrow while an open dispute exists");
      }

      const timestamp = new Date();

      const updatedSubOrder = await tx.subOrder.update({
        where: { id: subOrder.id },
        data: {
          status: OrderStatus.COMPLETED,
          escrowStatus: EscrowStatus.RELEASED,
          confirmedAt: subOrder.confirmedAt ?? timestamp,
          releasedAt: subOrder.releasedAt ?? timestamp,
        },
      });

      await tx.walletLedger.createMany({
        data: [
          {
            vendorId: subOrder.vendorId,
            subOrderId: subOrder.id,
            type: LedgerEntryType.ESCROW_RELEASE,
            amountKobo: subOrder.vendorPayoutKobo,
            description: `Escrow released to available balance for order ${subOrder.order.orderNumber}`,
            reference: `RELEASE:${subOrder.id}`,
          },
          {
            vendorId: subOrder.vendorId,
            subOrderId: subOrder.id,
            type: LedgerEntryType.PLATFORM_FEE,
            amountKobo: subOrder.platformFeeKobo,
            description: `Morah platform fee (5%) on order ${subOrder.order.orderNumber}`,
            reference: `FEE:${subOrder.id}`,
          },
        ],
      });

      await tx.vendor.update({
        where: { id: subOrder.vendorId },
        data: {
          pendingEscrowKobo: {
            decrement: subOrder.vendorPayoutKobo,
          },
          availableBalanceKobo: {
            increment: subOrder.vendorPayoutKobo,
          },
        },
      });

      return updatedSubOrder;
    },
    {
      maxWait: 10000,
      timeout: 20000,
    },
  );
}
