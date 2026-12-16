import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { UserRole } from "@/generate/prism";
import { getActorUser } from "@/lib/morah-auth";

function toSlug(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const user = await getActorUser(req, body.actorUserId);

    if (user.vendorProfile) {
      return NextResponse.json(
        { error: "This account already has a vendor profile" },
        { status: 409 },
      );
    }

    const storeName = String(body.storeName ?? "").trim();
    if (!storeName) {
      return NextResponse.json(
        { error: "Store name is required" },
        { status: 400 },
      );
    }

    const baseSlug = toSlug(body.slug || storeName) || `store-${Date.now()}`;
    const existingSlug = await prisma.vendor.findUnique({
      where: { slug: baseSlug },
      select: { id: true },
    });
    const slug = existingSlug
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const vendor = await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: user.id },
        data: { role: UserRole.VENDOR },
      });

      return tx.vendor.create({
        data: {
          userId: user.id,
          storeName,
          slug,
          tagline: body.tagline?.trim() || null,
          bio: body.bio?.trim() || null,
          city: body.city?.trim() || null,
          state: body.state?.trim() || null,
          bankName: body.bankName?.trim() || null,
          bankCode: body.bankCode?.trim() || null,
          accountNumber: body.accountNumber?.trim() || null,
          accountName: body.accountName?.trim() || null,
          isVerified: false,
        },
      });
    });

    return NextResponse.json(
      {
        vendor: {
          ...vendor,
          availableBalanceKobo: vendor.availableBalanceKobo.toString(),
          pendingEscrowKobo: vendor.pendingEscrowKobo.toString(),
        },
      },
      { status: 201 },
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to register vendor";
    const status =
      message.startsWith("Unauthorized") ||
      message === "Authentication required"
        ? 401
        : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
