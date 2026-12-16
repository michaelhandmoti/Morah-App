"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { formatNairaFromKobo } from "@/lib/morah-cart";

export interface RelatedCandidate {
  id: string;
  slug: string;
  title: string;
  category: string;
  type: string;
  priceKobo: string;
  imageUrl: string | null;
  vendorId: string;
  storeName: string;
  tags: string[];
  isExplicitRelated: boolean;
}

interface RelatedListingsSectionProps {
  currentVendorId: string;
  currentCategory: string;
  currentTags: string[];
  candidates: RelatedCandidate[];
}

type RelatedFilter = "ALL" | "CATEGORY" | "VENDOR" | "TAGS";

export function RelatedListingsSection({
  currentVendorId,
  currentCategory,
  currentTags,
  candidates,
}: RelatedListingsSectionProps) {
  const [filter, setFilter] = useState<RelatedFilter>("ALL");

  const scoredAndFiltered = useMemo(() => {
    const tagSet = new Set(currentTags.map((t) => t.toLowerCase()));

    const withScore = candidates.map((item) => {
      const matchingTags = item.tags.filter((t) => tagSet.has(t.toLowerCase()));
      const sameCategory =
        item.category.toLowerCase() === currentCategory.toLowerCase();
      const sameVendor = item.vendorId === currentVendorId;

      const score =
        (item.isExplicitRelated ? 100 : 0) +
        matchingTags.length * 15 +
        (sameCategory ? 10 : 0) +
        (sameVendor ? 5 : 0);

      return {
        item,
        score,
        matchingTags,
        sameCategory,
        sameVendor,
      };
    });

    const filtered = withScore.filter(
      ({ matchingTags, sameCategory, sameVendor }) => {
        if (filter === "CATEGORY") return sameCategory;
        if (filter === "VENDOR") return sameVendor;
        if (filter === "TAGS") return matchingTags.length > 0;
        return true;
      },
    );

    return filtered.sort((a, b) => b.score - a.score).slice(0, 4);
  }, [candidates, currentCategory, currentTags, currentVendorId, filter]);

  if (candidates.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold text-slate-900">
          Related Products
        </h2>

        <div className="inline-flex flex-wrap gap-1.5">
          {(
            [
              { id: "ALL", label: "All Related" },
              { id: "CATEGORY", label: "Same Category" },
              { id: "VENDOR", label: "Same Store" },
              { id: "TAGS", label: "Matching Tags" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                filter === tab.id
                  ? "bg-orange-600 text-white"
                  : "border border-stone-200 bg-white text-slate-700 hover:border-orange-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {scoredAndFiltered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-white p-6 text-center text-xs text-slate-500">
          No related items match this filter. Try switching to &ldquo;All
          Related&rdquo;.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {scoredAndFiltered.map(({ item, matchingTags }) => (
            <Link
              key={item.id}
              href={`/listings/${item.slug}`}
              className="group rounded-xl border border-stone-200 bg-white p-3.5 shadow-2xs transition hover:border-orange-400"
            >
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="mb-3 h-36 w-full rounded-lg object-cover"
                />
              )}
              <p className="text-[11px] font-semibold uppercase text-orange-600">
                {item.category}
              </p>
              <h3 className="mt-0.5 line-clamp-1 font-bold text-slate-900 group-hover:text-orange-600">
                {item.title}
              </h3>
              <p className="mt-1 text-sm font-extrabold text-slate-800">
                {formatNairaFromKobo(item.priceKobo)}
              </p>
              {matchingTags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {matchingTags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-orange-50 px-1.5 py-0.5 text-[10px] font-semibold text-orange-800"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
