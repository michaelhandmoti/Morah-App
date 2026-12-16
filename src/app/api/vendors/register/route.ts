import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { UserRole } from "@/generate/prism";
import { resolveActorUserId } from "@/lib/morah-auth";

function toVendorSlug(storeName: string) {
  return (
    storeName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `store-${Date.now()}`
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const storeName = String(body.storeName ?? "").trim();
    const tagline = String(body.tagline ?? "").trim() || null;
    const bio = String(body.bio ?? "").trim() || null;
    const city = String(body.city ?? "").trim() || null;
    const state = String(body.state ?? "").trim() || null;
    const bankName = String(body.bankName ?? "").trim() || null;
    const bankCode = String(body.bankCode ?? "").trim() || null;
    const accountNumber = String(body.accountNumber ?? "").trim() || null;
    const accountName = String(body.accountName ?? "").trim() || null;

    if (!storeName || !city || !state) {
      return NextResponse.json(
        { error: "Store name, city, and state are required" },
        { status: 400 }
      );
    }

    const actorUserId = await resolveActorUserId(req, body.actorUserId);
    let user = actorUserId
      ? await prisma.user.findUnique({
          where: { id: actorUserId },
          include: { vendorProfile: true },
        })
      : null;

    if (!user) {
      const email = String(body.email ?? "").trim().toLowerCase();
      const fullName = String(body.fullName ?? "").trim();
      const phone = String(body.phone ?? "").trim() || null;

      if (!email || !fullName) {
        return NextResponse.json(
          { error: "Full name and email are required to create a vendor account" },
          { status: 400 }
        );
      }

      user = await prisma.user.upsert({
        where: { email },
        update: { fullName, ...(phone ? { phone } : {}) },
        create: {
          email,
          fullName,
          phone,
          role: UserRole.VENDOR,
        },
        include: { vendorProfile: true },
      });
    }

    if (user.vendorProfile) {
      return NextResponse.json(
        {
          error: "This user already has a registered vendor store",
          vendor: {
            ...user.vendorProfile,
            availableBalanceKobo: user.vendorProfile.availableBalanceKobo.toString(),
            pendingEscrowKobo: user.vendorProfile.pendingEscrowKobo.toString(),
          },
        },
        { status: 409 }
      );
    }

    const baseSlug = toVendorSlug(storeName);
    const existingSlug = await prisma.vendor.findUnique({
      where: { slug: baseSlug },
      select: { id: true },
    });
    const slug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const [vendor] = await prisma.$transaction([
      prisma.vendor.create({
        data: {
          userId: user.id,
          storeName,
          slug,
          tagline,
          bio,
          city,
          state,
          bankName,
          bankCode,
          accountNumber,
          accountName,
          isVerified: false,
        },
      }),
      prisma.user.update({
        where: { id: user.id },
        data: { role: UserRole.VENDOR },
      }),
    ]);

    const res = NextResponse.json(
      {
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          role: UserRole.VENDOR,
        },
        vendor: {
          ...vendor,
          availableBalanceKobo: vendor.availableBalanceKobo.toString(),
          pendingEscrowKobo: vendor.pendingEscrowKobo.toString(),
        },
      },
      { status: 201 }
    );

    res.cookies.set("morah_user_id", user.id, {
      httpOnly: false,
      sameSite: "lax",
      path: "/",
    });

    return res;
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to register vendor";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
