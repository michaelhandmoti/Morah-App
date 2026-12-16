import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  buildListingOrderBy,
  buildListingWhereInput,
} from "@/lib/marketplace-filters";
import { getSessionUser } from "@/lib/session";
import {
  MarketplaceClient,
  type SerializedListing,
  type SerializedVendor,
} from "@/components/MarketplaceClient";

export const instant = false;

interface HomePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function getParam(
  params: Record<string, string | string[] | undefined>,
  key: string,
): string | undefined {
  const val = params[key];
  if (Array.isArray(val)) return val[0];
  return val;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  await connection();
  const resolvedParams = await searchParams;

  const filterParams = {
    q: getParam(resolvedParams, "q"),
    type: getParam(resolvedParams, "type"),
    category: getParam(resolvedParams, "category"),
    city: getParam(resolvedParams, "city"),
    minNaira: getParam(resolvedParams, "minNaira"),
    maxNaira: getParam(resolvedParams, "maxNaira"),
    sort: getParam(resolvedParams, "sort"),
  };

  const where = buildListingWhereInput(filterParams);
  const orderBy = buildListingOrderBy(filterParams.sort);

  const [
    sessionUser,
    vendorsRaw,
    listingsRaw,
    allActiveListingsMeta,
    defaultBuyer,
  ] = await Promise.all([
    getSessionUser(),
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
        user: {
          select: { phone: true },
        },
      },
    }),
    prisma.listing.findMany({
      where,
      orderBy: [orderBy, { createdAt: "desc" }],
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
            user: {
              select: { phone: true },
            },
          },
        },
      },
    }),
    prisma.listing.findMany({
      where: { isActive: true },
      select: {
        category: true,
        locationLabel: true,
        vendor: {
          select: { city: true },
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

  const categories = Array.from(
    new Set(
      allActiveListingsMeta
        .map((l) => l.category?.trim())
        .filter((c): c is string => Boolean(c)),
    ),
  ).sort((a, b) => a.localeCompare(b));

  const cities = Array.from(
    new Set(
      allActiveListingsMeta
        .flatMap((l) => [l.locationLabel?.trim(), l.vendor?.city?.trim()])
        .filter((c): c is string => Boolean(c)),
    ),
  ).sort((a, b) => a.localeCompare(b));

  const vendors: SerializedVendor[] = vendorsRaw.map((v) => ({
    id: v.id,
    storeName: v.storeName,
    slug: v.slug,
    tagline: v.tagline ?? null,
    city: v.city ?? null,
    state: v.state ?? null,
    isVerified: Boolean(v.isVerified),
    phone: v.user?.phone ?? null,
  }));

  const listings: SerializedListing[] = listingsRaw.map((item) => ({
    id: item.id,
    slug: item.slug,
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
      phone: item.vendor.user?.phone ?? null,
    },
  }));

  return (
    <MarketplaceClient
      initialVendors={vendors}
      initialListings={listings}
      categories={categories}
      cities={cities}
      currentUser={sessionUser}
      defaultBuyerId={sessionUser?.id ?? defaultBuyer?.id ?? ""}
      defaultBuyerEmail={sessionUser?.email ?? defaultBuyer?.email ?? ""}
    />
  );
}
