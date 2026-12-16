import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { resolveActorUserId } from "@/lib/morah-auth";
import { ListingType } from "@/generate/prism";

interface PatchListingBody {
  title?: string;
  description?: string;
  category?: string;
  priceNaira?: number | string;
  priceKobo?: number | string;
  stock?: number | null;
  durationMinutes?: number | null;
  locationLabel?: string | null;
  images?: string[];
  isActive?: boolean;
  actorUserId?: string;
}

function parseKoboFromBody(body: PatchListingBody): bigint | null {
  if (
    body.priceKobo !== undefined &&
    body.priceKobo !== null &&
    body.priceKobo !== ""
  ) {
    const parsed = BigInt(String(body.priceKobo));
    if (parsed < BigInt(0)) {
      throw new Error("priceKobo cannot be negative");
    }
    return parsed;
  }

  if (
    body.priceNaira !== undefined &&
    body.priceNaira !== null &&
    body.priceNaira !== ""
  ) {
    const raw = String(body.priceNaira).trim();
    if (!/^\d+(\.\d{1,2})?$/.test(raw)) {
      throw new Error("Enter a valid Naira amount with up to 2 decimal places");
    }
    const [whole, fraction = ""] = raw.split(".");
    const paddedFraction = fraction.padEnd(2, "0");
    return BigInt(whole) * BigInt(100) + BigInt(paddedFraction);
  }

  return null;
}

async function authorizeVendorListing(
  req: NextRequest,
  vendorId: string,
  listingId: string,
  explicitActorId?: string,
) {
  const actorUserId = await resolveActorUserId(req, explicitActorId);
  if (!actorUserId) {
    return { error: "Unauthorized", status: 401 as const };
  }

  const listing = await prisma.listing.findFirst({
    where: {
      id: listingId,
      vendorId,
    },
    include: {
      vendor: {
        select: {
          id: true,
          userId: true,
        },
      },
    },
  });

  if (!listing) {
    return { error: "Listing not found for this vendor", status: 404 as const };
  }

  const ownsVendor =
    listing.vendor.userId === actorUserId || listing.vendorId === actorUserId;
  if (!ownsVendor) {
    return {
      error: "You do not have permission to manage this listing",
      status: 403 as const,
    };
  }

  return { listing, status: 200 as const };
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ vendorId: string; listingId: string }> },
) {
  try {
    const { vendorId, listingId } = await context.params;
    const body = (await req.json()) as PatchListingBody;

    const auth = await authorizeVendorListing(
      req,
      vendorId,
      listingId,
      body.actorUserId,
    );
    if ("error" in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const nextPriceKobo = parseKoboFromBody(body);

    const data: {
      title?: string;
      description?: string;
      category?: string;
      priceKobo?: bigint;
      stock?: number | null;
      durationMinutes?: number | null;
      locationLabel?: string | null;
      images?: string[];
      isActive?: boolean;
    } = {};

    if (typeof body.title === "string" && body.title.trim()) {
      data.title = body.title.trim();
    }
    if (typeof body.description === "string" && body.description.trim()) {
      data.description = body.description.trim();
    }
    if (typeof body.category === "string" && body.category.trim()) {
      data.category = body.category.trim();
    }
    if (nextPriceKobo !== null) {
      data.priceKobo = nextPriceKobo;
    }
    if (body.stock !== undefined) {
      if (auth.listing.type === ListingType.SERVICE) {
        data.stock = null;
      } else if (body.stock === null) {
        data.stock = 0;
      } else {
        const parsedStock = Number(body.stock);
        if (!Number.isInteger(parsedStock) || parsedStock < 0) {
          return NextResponse.json(
            { error: "Stock must be a non-negative whole number" },
            { status: 400 },
          );
        }
        data.stock = parsedStock;
      }
    }
    if (body.durationMinutes !== undefined) {
      if (body.durationMinutes === null) {
        data.durationMinutes = null;
      } else {
        const mins = Number(body.durationMinutes);
        if (!Number.isInteger(mins) || mins <= 0) {
          return NextResponse.json(
            { error: "Duration must be a positive number of minutes" },
            { status: 400 },
          );
        }
        data.durationMinutes = mins;
      }
    }
    if (body.locationLabel !== undefined) {
      data.locationLabel =
        typeof body.locationLabel === "string" && body.locationLabel.trim()
          ? body.locationLabel.trim()
          : null;
    }
    if (Array.isArray(body.images)) {
      data.images = body.images.filter(
        (url) => typeof url === "string" && url.trim(),
      );
    }
    if (typeof body.isActive === "boolean") {
      data.isActive = body.isActive;
    }

    const updated = await prisma.listing.update({
      where: { id: auth.listing.id },
      data,
    });

    return NextResponse.json(
      {
        listing: {
          ...updated,
          priceKobo: updated.priceKobo.toString(),
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("PATCH vendor listing error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to update listing",
      },
      { status: 400 },
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ vendorId: string; listingId: string }> },
) {
  try {
    const { vendorId, listingId } = await context.params;
    const auth = await authorizeVendorListing(req, vendorId, listingId);
    if ("error" in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const existingOrderItemCount = await prisma.orderItem.count({
      where: { listingId: auth.listing.id },
    });

    if (existingOrderItemCount > 0) {
      const archived = await prisma.listing.update({
        where: { id: auth.listing.id },
        data: { isActive: false },
      });

      return NextResponse.json(
        {
          archived: true,
          deleted: false,
          message:
            "Listing has existing orders, so it was deactivated instead of deleted.",
          listingId: archived.id,
        },
        { status: 200 },
      );
    }

    await prisma.listing.delete({
      where: { id: auth.listing.id },
    });

    return NextResponse.json(
      {
        archived: false,
        deleted: true,
        listingId: auth.listing.id,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("DELETE vendor listing error:", error);
    return NextResponse.json(
      { error: "Failed to remove listing" },
      { status: 500 },
    );
  }
}
