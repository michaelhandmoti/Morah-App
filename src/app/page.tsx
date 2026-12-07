import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  MarketplaceClient,
  type SerializedListing,
  type SerializedVendor,
} from "@/components/MarketplaceClient";

export const instant = false;

export default async function HomePage() {
  await connection();

  const [vendorsRaw, listingsRaw, defaultBuyer] = await Promise.all([
    prisma.vendor.findMany({
      orderBy: [{ isVerified: "desc" }, { createdAt: "asc" }],
      select: {
        id: true,
        storeName: true,
        slug: true,
        tagline: true,
        city: true,
        state: true,
        isVerified: true,
      },
    }),
    prisma.listing.findMany({
      where: { isActive: true },
      orderBy: [{ createdAt: "desc" }],
      include: {
        vendor: {
          select: {
            id: true,
            storeName: true,
            slug: true,
            tagline: true,
            city: true,
            state: true,
            isVerified: true,
          },
        },
      },
    }),
    prisma.user.findFirst({
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        email: true,
      },
    }),
  ]);

  const vendors: SerializedVendor[] = vendorsRaw.map((v) => ({
    id: v.id,
    storeName: v.storeName,
    slug: v.slug,
    tagline: v.tagline ?? null,
    city: v.city ?? null,
    state: v.state ?? null,
    isVerified: Boolean(v.isVerified),
  }));

  const listings: SerializedListing[] = listingsRaw.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description ?? null,
    type: String(item.type),
    category: item.category ?? "General",
    priceKobo: item.priceKobo.toString(),
    stock: typeof item.stock === "number" ? item.stock : null,
    imageUrl:
      Array.isArray(item.images) && item.images.length > 0
        ? String(item.images[0])
        : null,
    vendorId: item.vendorId,
    vendor: {
      id: item.vendor.id,
      storeName: item.vendor.storeName,
      slug: item.vendor.slug,
      tagline: item.vendor.tagline ?? null,
      city: item.vendor.city ?? null,
      state: item.vendor.state ?? null,
      isVerified: Boolean(item.vendor.isVerified),
    },
  }));

  return (
    <MarketplaceClient
      initialVendors={vendors}
      initialListings={listings}
      defaultBuyerId={defaultBuyer?.id ?? ""}
      defaultBuyerEmail={defaultBuyer?.email ?? ""}
    />
  );
}
