import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ListingType } from "@/generate/prism";
import { assertVendorForUser } from "@/lib/morah-auth";

function toListingSlug(title: string) {
  return (
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `listing-${Date.now()}`
  );
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ vendorId: string }> },
) {
  try {
    const { vendorId } = await context.params;
    const body = await req.json();

    const { vendor } = await assertVendorForUser(
      req,
      vendorId,
      body.actorUserId,
    );

    const type: ListingType =
      body.type === ListingType.SERVICE || body.type === "SERVICE"
        ? ListingType.SERVICE
        : ListingType.PRODUCT;

    const title = String(body.title ?? "").trim();
    const category = String(body.category ?? "").trim();
    const description = String(body.description ?? "").trim();
    const materials = String(body.materials ?? "").trim();
    const locationLabel = String(
      body.locationLabel ?? vendor.city ?? "",
    ).trim();
    const priceNaira = Number(body.priceNaira);

    const rawImages: string[] = Array.isArray(body.images)
      ? body.images.map((u: unknown) => String(u ?? "").trim()).filter(Boolean)
      : typeof body.imageUrl === "string" && body.imageUrl.trim()
        ? [body.imageUrl.trim()]
        : [];

    if (!title) {
      return NextResponse.json(
        { error: "Product/service title is required." },
        { status: 400 },
      );
    }
    if (!category) {
      return NextResponse.json(
        { error: "Category is required." },
        { status: 400 },
      );
    }
    if (!Number.isFinite(priceNaira) || priceNaira <= 0) {
      return NextResponse.json(
        { error: "Price in Naira must be greater than 0." },
        { status: 400 },
      );
    }
    if (!locationLabel) {
      return NextResponse.json(
        { error: "Location label is required." },
        { status: 400 },
      );
    }
    if (rawImages.length === 0) {
      return NextResponse.json(
        { error: "At least one product/gallery image is required." },
        { status: 400 },
      );
    }
    if (!materials) {
      return NextResponse.json(
        { error: "Materials / what the product is made of is required." },
        { status: 400 },
      );
    }
    if (!description) {
      return NextResponse.json(
        { error: "Description is required." },
        { status: 400 },
      );
    }

    const stock = type === ListingType.PRODUCT ? Number(body.stock ?? 0) : null;
    if (
      type === ListingType.PRODUCT &&
      (!Number.isInteger(stock) || (stock ?? 0) < 1)
    ) {
      return NextResponse.json(
        { error: "Stock quantity must be at least 1 for a product." },
        { status: 400 },
      );
    }

    const durationMinutes =
      type === ListingType.SERVICE ? Number(body.durationMinutes ?? 60) : null;
    if (
      type === ListingType.SERVICE &&
      (!Number.isFinite(durationMinutes) || (durationMinutes ?? 0) < 15)
    ) {
      return NextResponse.json(
        { error: "Service duration must be at least 15 minutes." },
        { status: 400 },
      );
    }

    const relatedIds: string[] = Array.isArray(body.relatedListingIds)
      ? body.relatedListingIds
          .map((id: unknown) => String(id).trim())
          .filter(Boolean)
      : [];

    // Encode structured materials + related IDs cleanly if your Prisma Listing model doesn't
    // have dedicated `materials` or `relatedIds` columns yet, or store them directly if present.
    const fullDescription = [
      description,
      "",
      `What It's Made Of / Materials: ${materials}`,
      relatedIds.length > 0
        ? `Related Listing IDs: ${relatedIds.join(",")}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    const priceKobo = BigInt(Math.round(priceNaira * 100));
    const baseSlug = toListingSlug(title);
    const existingSlug = await prisma.listing.findFirst({
      where: { vendorId: vendor.id, slug: baseSlug },
      select: { id: true },
    });
    const slug = existingSlug
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const listing = await prisma.listing.create({
      data: {
        vendorId: vendor.id,
        type,
        title,
        slug,
        description: fullDescription,
        category,
        priceKobo,
        currency: "NGN",
        stock,
        durationMinutes,
        locationLabel,
        images: rawImages,
        isActive: true,
      },
    });

    return NextResponse.json(
      {
        listing: {
          ...listing,
          priceKobo: listing.priceKobo.toString(),
        },
      },
      { status: 201 },
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create listing";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
