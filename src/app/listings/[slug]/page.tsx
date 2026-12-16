import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { ListingType } from "@/generate/prism";
import { formatNairaFromKobo } from "@/lib/morah-cart";
import { ListingGallery } from "@/components/ListingGallery";
import { ListingPurchasePanel } from "@/components/ListingPurchasePanel";

interface ListingDetailPageProps {
  params: Promise<{ slug: string }>;
}

function parseListingDetails(rawDescription: string) {
  const lines = rawDescription.split("\n");
  const materialsLine = lines.find((line) =>
    line.startsWith("What It's Made Of / Materials:"),
  );
  const relatedLine = lines.find((line) =>
    line.startsWith("Related Listing IDs:"),
  );

  const materials = materialsLine
    ? materialsLine.replace("What It's Made Of / Materials:", "").trim()
    : null;

  const relatedIds = relatedLine
    ? relatedLine
        .replace("Related Listing IDs:", "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const cleanDescription = lines
    .filter(
      (line) =>
        !line.startsWith("What It's Made Of / Materials:") &&
        !line.startsWith("Related Listing IDs:"),
    )
    .join("\n")
    .trim();

  return { cleanDescription, materials, relatedIds };
}

async function ListingDetailContent({ params }: ListingDetailPageProps) {
  await connection();
  const { slug } = await params;

  const listing = await prisma.listing.findFirst({
    where: { slug },
    include: {
      vendor: {
        select: {
          id: true,
          storeName: true,
          slug: true,
          city: true,
          state: true,
          isVerified: true,
          user: {
            select: {
              phone: true,
            },
          },
        },
      },
    },
  });

  if (!listing) {
    notFound();
  }

  const { cleanDescription, materials, relatedIds } = parseListingDetails(
    listing.description,
  );

  const relatedListings = await prisma.listing.findMany({
    where: {
      id: { not: listing.id },
      isActive: true,
      OR: [
        ...(relatedIds.length > 0 ? [{ id: { in: relatedIds } }] : []),
        { vendorId: listing.vendorId },
        { category: listing.category },
      ],
    },
    take: 4,
    orderBy: { createdAt: "desc" },
  });

  const gallery =
    listing.images && listing.images.length > 0 ? listing.images : [];

  const locationDisplay =
    listing.locationLabel ||
    [listing.vendor.city, listing.vendor.state].filter(Boolean).join(", ") ||
    "Nigeria";

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <Link
          href={`/vendors/${listing.vendor.slug}`}
          className="font-semibold text-orange-600 hover:underline"
        >
          ← Back to {listing.vendor.storeName}
        </Link>
        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {listing.category}
        </span>
      </div>

      <section className="grid gap-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs md:grid-cols-2">
        {/* Image & Gallery */}
        <ListingGallery title={listing.title} images={gallery} />

        {/* Product Details & What It's Made Of */}
        <div className="space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              {String(listing.type)}
            </span>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900">
              {listing.title}
            </h1>
            <p className="mt-2 text-2xl font-extrabold text-slate-900">
              {formatNairaFromKobo(listing.priceKobo)}
            </p>
          </div>

          <ListingPurchasePanel
            listing={{
              id: listing.id,
              slug: listing.slug,
              title: listing.title,
              type: String(listing.type),
              category: listing.category,
              priceKobo: listing.priceKobo.toString(),
              stock: listing.stock,
              durationMinutes: listing.durationMinutes,
              imageUrl: gallery[0] ?? null,
              vendor: {
                id: listing.vendor.id,
                storeName: listing.vendor.storeName,
                slug: listing.vendor.slug,
                city: listing.vendor.city,
                state: listing.vendor.state,
                isVerified: listing.vendor.isVerified,
                phone: listing.vendor.user?.phone ?? null,
              },
            }}
          />

          <dl className="grid grid-cols-2 gap-3 rounded-xl bg-stone-50 p-4 text-xs">
            <div>
              <dt className="font-semibold text-slate-500">Vendor</dt>
              <dd className="mt-0.5 font-bold text-slate-900">
                <Link
                  href={`/vendors/${listing.vendor.slug}`}
                  className="hover:text-orange-600 hover:underline"
                >
                  {listing.vendor.storeName}
                </Link>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-500">Location</dt>
              <dd className="mt-0.5 font-bold text-slate-900">
                {locationDisplay}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-500">Availability</dt>
              <dd className="mt-0.5 font-bold text-slate-900">
                {listing.type === ListingType.PRODUCT
                  ? `${listing.stock ?? 0} in stock`
                  : `${listing.durationMinutes ?? 60} mins session`}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-500">Verification</dt>
              <dd className="mt-0.5 font-bold text-slate-900">
                {listing.vendor.isVerified
                  ? "Verified Store"
                  : "Standard Store"}
              </dd>
            </div>
          </dl>

          {materials && (
            <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-orange-900">
                What It&apos;s Made Of / Materials
              </h2>
              <p className="mt-1.5 text-sm text-slate-800">{materials}</p>
            </div>
          )}

          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Description &amp; Details
            </h2>
            <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-700">
              {cleanDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedListings.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900">
            Related Products
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedListings.map((rel) => (
              <Link
                key={rel.id}
                href={`/listings/${rel.slug}`}
                className="group rounded-xl border border-stone-200 bg-white p-3.5 shadow-2xs transition hover:border-orange-400"
              >
                {rel.images?.[0] && (
                  <img
                    src={rel.images[0]}
                    alt={rel.title}
                    className="mb-3 h-36 w-full rounded-lg object-cover"
                  />
                )}
                <p className="text-[11px] font-semibold uppercase text-orange-600">
                  {rel.category}
                </p>
                <h3 className="mt-0.5 line-clamp-1 font-bold text-slate-900 group-hover:text-orange-600">
                  {rel.title}
                </h3>
                <p className="mt-1 text-sm font-extrabold text-slate-800">
                  {formatNairaFromKobo(rel.priceKobo)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default function ListingDetailPage(props: ListingDetailPageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 text-sm text-slate-500">
            Loading listing details...
          </div>
        </main>
      }
    >
      <ListingDetailContent params={props.params} />
    </Suspense>
  );
}
