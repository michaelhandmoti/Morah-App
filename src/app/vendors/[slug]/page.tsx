import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { formatNairaFromKobo } from "@/lib/morah-cart";

function StorefrontShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
      <header className="sticky top-0 z-20 border-b border-stone-200/90 bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link
            href="/"
            className="text-sm font-semibold text-slate-700 hover:text-orange-600 transition"
          >
            ← Marketplace
          </Link>

          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-800">
            Vendor Storefront
          </span>
        </div>
      </header>
      {children}
    </div>
  );
}

async function VendorStorefrontContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;

  const vendor = await prisma.vendor.findUnique({
    where: { slug },
    include: {
      listings: {
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!vendor) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <div className="flex justify-end">
        <Link
          href={`/vendors/${vendor.slug}/dashboard`}
          className="text-sm font-semibold text-orange-600 hover:underline"
        >
          Open Vendor Dashboard →
        </Link>
      </div>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
          {vendor.city}, {vendor.state}
        </span>
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          {vendor.storeName}
        </h1>
        {vendor.tagline && (
          <p className="text-sm font-medium text-slate-700">{vendor.tagline}</p>
        )}
        {vendor.bio && <p className="text-sm text-slate-500">{vendor.bio}</p>}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">
          Listings ({vendor.listings.length})
        </h2>

        {vendor.listings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-slate-500">
            No active listings yet.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vendor.listings.map((listing) => (
              <article
                key={listing.id}
                className="group rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs flex flex-col justify-between gap-3 transition hover:border-orange-300 hover:shadow-md"
              >
                <div className="space-y-2.5">
                  {Array.isArray(listing.images) &&
                    listing.images.length > 0 && (
                      <Link
                        href={`/listings/${listing.slug}`}
                        className="block overflow-hidden rounded-xl border border-stone-100 bg-stone-50"
                      >
                        <img
                          src={String(listing.images[0])}
                          alt={listing.title}
                          className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </Link>
                    )}
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-orange-600">
                    {String(listing.type)}
                  </span>
                  <Link
                    href={`/listings/${listing.slug}`}
                    className="block text-base font-extrabold text-slate-900 hover:text-orange-600 transition"
                  >
                    {listing.title}
                  </Link>
                  {listing.description && (
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {listing.description}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-stone-100 pt-3">
                  <p className="text-sm font-black text-slate-900">
                    {formatNairaFromKobo(listing.priceKobo)}
                  </p>
                  <Link
                    href={`/listings/${listing.slug}`}
                    className="text-xs font-extrabold text-orange-600 hover:underline"
                  >
                    View More Details →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default function VendorStorefrontPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <StorefrontShell>
      <Suspense
        fallback={
          <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 text-sm text-slate-500">
              Loading storefront...
            </div>
          </main>
        }
      >
        <VendorStorefrontContent params={params} />
      </Suspense>
    </StorefrontShell>
  );
}
