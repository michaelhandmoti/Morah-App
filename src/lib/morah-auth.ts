import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { UserRole } from "@/generate/prism";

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

export async function getActorUser(
  req: NextRequest,
  fallbackBodyUserId?: string,
) {
  const actorUserId = await resolveActorUserId(req, fallbackBodyUserId);
  if (!actorUserId) {
    throw new Error("Authentication required");
  }

  const user = await prisma.user.findUnique({
    where: { id: actorUserId },
    include: { vendorProfile: true },
  });

  if (!user) {
    throw new Error("User account not found");
  }

  return user;
}

export async function assertAdminRole(
  req: NextRequest,
  fallbackBodyUserId?: string,
) {
  const user = await getActorUser(req, fallbackBodyUserId);
  if (user.role !== UserRole.ADMIN) {
    throw new Error("Unauthorized: admin access required");
  }
  return user;
}

export async function assertVendorForUser(
  req: NextRequest,
  targetVendorId?: string,
  fallbackBodyUserId?: string,
) {
  const user = await getActorUser(req, fallbackBodyUserId);

  if (!user.vendorProfile) {
    throw new Error("Vendor profile not found for this account");
  }

  if (targetVendorId && user.vendorProfile.id !== targetVendorId) {
    throw new Error("Unauthorized: vendor profile does not match current user");
  }

  return { user, vendor: user.vendorProfile };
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
