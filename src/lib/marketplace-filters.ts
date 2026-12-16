import { Prisma, ListingType } from "@/generate/prism";

export function buildListingWhereInput(params: {
  q?: string;
  type?: string;
  category?: string;
  city?: string;
  minNaira?: string;
  maxNaira?: string;
}): Prisma.ListingWhereInput {
  const where: Prisma.ListingWhereInput = { isActive: true };

  if (params.type === "PRODUCT" || params.type === "SERVICE") {
    where.type = params.type as ListingType;
  }

  if (params.category) {
    where.category = { equals: params.category, mode: "insensitive" };
  }

  if (params.city) {
    where.OR = [
      { locationLabel: { contains: params.city, mode: "insensitive" } },
      {
        vendor: { is: { city: { equals: params.city, mode: "insensitive" } } },
      },
    ];
  }

  const priceFilter: Prisma.BigIntFilter = {};
  if (params.minNaira && Number(params.minNaira) >= 0) {
    priceFilter.gte = BigInt(Math.round(Number(params.minNaira) * 100));
  }
  if (params.maxNaira && Number(params.maxNaira) >= 0) {
    priceFilter.lte = BigInt(Math.round(Number(params.maxNaira) * 100));
  }
  if (priceFilter.gte !== undefined || priceFilter.lte !== undefined) {
    where.priceKobo = priceFilter;
  }

  if (params.q && params.q.trim()) {
    const query = params.q.trim();
    const searchClause: Prisma.ListingWhereInput[] = [
      { title: { contains: query, mode: "insensitive" } },
      { description: { contains: query, mode: "insensitive" } },
      { category: { contains: query, mode: "insensitive" } },
      {
        vendor: { is: { storeName: { contains: query, mode: "insensitive" } } },
      },
    ];
    where.AND = [
      ...(Array.isArray(where.AND) ? where.AND : where.AND ? [where.AND] : []),
      { OR: searchClause },
    ];
  }

  return where;
}

export function buildListingOrderBy(
  sort?: string,
): Prisma.ListingOrderByWithRelationInput {
  switch (sort) {
    case "price_asc":
      return { priceKobo: "asc" };
    case "price_desc":
      return { priceKobo: "desc" };
    default:
      return { createdAt: "desc" };
  }
}
