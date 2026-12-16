import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertAdminRole } from "@/lib/morah-auth";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ vendorId: string }> },
) {
  try {
    const body = await req.json().catch(() => ({}));
    await assertAdminRole(req, body.actorUserId);

    const { vendorId } = await context.params;
    const isVerified =
      typeof body.isVerified === "boolean" ? body.isVerified : true;

    const vendor = await prisma.vendor.update({
      where: { id: vendorId },
      data: { isVerified },
    });

    return NextResponse.json({
      vendor: {
        ...vendor,
        availableBalanceKobo: vendor.availableBalanceKobo.toString(),
        pendingEscrowKobo: vendor.pendingEscrowKobo.toString(),
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update vendor status";
    const status = message.startsWith("Unauthorized") ? 403 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
