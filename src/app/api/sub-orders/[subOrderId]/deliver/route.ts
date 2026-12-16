import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { resolveActorUserId } from "@/lib/morah-auth";
import { EscrowStatus, OrderStatus } from "@/generate/prism";

const DELIVERABLE_STATUSES = new Set<OrderStatus>([
  OrderStatus.PAID,
  OrderStatus.PROCESSING,
  OrderStatus.SHIPPED_OR_IN_PROGRESS,
]);

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ subOrderId: string }> },
) {
  try {
    const { subOrderId } = await context.params;
    const body = (await req.json().catch(() => ({}))) as {
      vendorId?: string;
      actorUserId?: string;
    };

    const actorUserId = await resolveActorUserId(
      req,
      body.actorUserId ?? body.vendorId,
    );

    if (!actorUserId) {
      return NextResponse.json(
        { error: "Authenticated vendor or vendorId is required" },
        { status: 401 },
      );
    }

    const updated = await prisma.$transaction(async (tx) => {
      const subOrder = await tx.subOrder.findUnique({
        where: { id: subOrderId },
        include: {
          vendor: {
            select: {
              id: true,
              userId: true,
            },
          },
          order: {
            select: { isPaid: true },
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

      const ownsVendor =
        subOrder.vendor.userId === actorUserId ||
        subOrder.vendorId === actorUserId ||
        (body.vendorId ? subOrder.vendorId === body.vendorId : false);

      if (!ownsVendor) {
        throw new Error("Unauthorized to mark this sub-order as delivered");
      }

      if (!subOrder.order.isPaid) {
        throw new Error("Order has not been paid");
      }

      if (subOrder.disputes.length > 0) {
        throw new Error("Cannot mark delivered while a dispute is open");
      }

      if (subOrder.escrowStatus !== EscrowStatus.HELD) {
        throw new Error(
          `Cannot mark delivered when escrow status is ${subOrder.escrowStatus}`,
        );
      }

      if (subOrder.status === OrderStatus.DELIVERED) {
        return subOrder;
      }

      if (!DELIVERABLE_STATUSES.has(subOrder.status)) {
        throw new Error(
          `Cannot mark delivered from order status ${subOrder.status}`,
        );
      }

      return tx.subOrder.update({
        where: { id: subOrder.id },
        data: {
          status: OrderStatus.DELIVERED,
          deliveredAt: subOrder.deliveredAt ?? new Date(),
        },
      });
    });

    return NextResponse.json(
      {
        id: updated.id,
        status: updated.status,
        escrowStatus: updated.escrowStatus,
        deliveredAt: updated.deliveredAt,
      },
      { status: 200 },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to mark as delivered";
    const status = message.includes("Unauthorized")
      ? 403
      : message.includes("not found")
        ? 404
        : 400;

    return NextResponse.json({ error: message }, { status });
  }
}
