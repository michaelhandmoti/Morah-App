import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function resolveActorUserId(
  req: NextRequest,
  fallbackBodyUserId?: string,
): Promise<string | null> {
  const headerUserId = req.headers.get("x-morah-user-id")?.trim();
  if (headerUserId) {
    return headerUserId;
  }

  const cookieStore = await cookies();
  const cookieUserId = cookieStore.get("morah_user_id")?.value?.trim();
  if (cookieUserId) {
    return cookieUserId;
  }

  return fallbackBodyUserId?.trim() || null;
}

export async function assertBuyerOwnership(
  actorUserId: string,
  targetBuyerId: string,
) {
  const buyer = await prisma.user.findUnique({
    where: { id: targetBuyerId },
    select: { id: true },
  });

  if (!buyer) {
    throw new Error("Buyer account not found");
  }

  if (buyer.id !== actorUserId) {
    throw new Error("Unauthorized: buyer account does not match current user");
  }

  return buyer;
}

export async function assertVendorOwnershipForSubOrder(
  actorUserId: string,
  subOrderId: string,
) {
  const subOrder = await prisma.subOrder.findUnique({
    where: { id: subOrderId },
    include: {
      vendor: {
        select: { id: true, userId: true },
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

  if (subOrder.vendor.userId !== actorUserId) {
    throw new Error("Unauthorized to manage this vendor sub-order");
  }

  return subOrder;
}
