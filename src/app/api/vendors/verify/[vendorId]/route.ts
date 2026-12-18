import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ vendorId: string }> },
) {
  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { id: sessionUser.id },
      select: { role: true },
    });

    if (!dbUser || dbUser.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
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
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
