"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, useTransition } from "react";

interface MarketplaceFilterBarProps {
  categories: string[];
  cities: string[];
}

export function MarketplaceFilterBar({
  categories,
  cities,
}: MarketplaceFilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [q, setQ] = useState(searchParams.get("q") ?? "");
  const [type, setType] = useState(searchParams.get("type") ?? "ALL");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [city, setCity] = useState(searchParams.get("city") ?? "");
  const [minNaira, setMinNaira] = useState(searchParams.get("minNaira") ?? "");
  const [maxNaira, setMaxNaira] = useState(searchParams.get("maxNaira") ?? "");
  const [sort, setSort] = useState(searchParams.get("sort") ?? "newest");

  function applyFilters(
    overrides?: Partial<{
      q: string;
      type: string;
      category: string;
      city: string;
      minNaira: string;
      maxNaira: string;
      sort: string;
    }>,
  ) {
    const next = {
      q,
      type,
      category,
      city,
      minNaira,
      maxNaira,
      sort,
      ...overrides,
    };

    const params = new URLSearchParams();
    if (next.q.trim()) params.set("q", next.q.trim());
    if (next.type && next.type !== "ALL") params.set("type", next.type);
    if (next.category) params.set("category", next.category);
    if (next.city) params.set("city", next.city);
    if (next.minNaira.trim()) params.set("minNaira", next.minNaira.trim());
    if (next.maxNaira.trim()) params.set("maxNaira", next.maxNaira.trim());
    if (next.sort && next.sort !== "newest") params.set("sort", next.sort);

    const qs = params.toString();
    startTransition(() => {
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    });
  }

  function resetAll() {
    setQ("");
    setType("ALL");
    setCategory("");
    setCity("");
    setMinNaira("");
    setMaxNaira("");
    setSort("newest");
    startTransition(() => {
      router.push(pathname, { scroll: false });
    });
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        applyFilters();
      }}
      className="rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs space-y-3"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search products or services..."
          className="lg:col-span-2 rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none"
        />

        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            applyFilters({ type: e.target.value });
          }}
          className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-orange-500 focus:outline-none"
        >
          <option value="ALL">All Types</option>
          <option value="PRODUCT">Products</option>
          <option value="SERVICE">Services</option>
        </select>

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            applyFilters({ category: e.target.value });
          }}
          className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-orange-500 focus:outline-none"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            applyFilters({ city: e.target.value });
          }}
          className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-orange-500 focus:outline-none"
        >
          <option value="">All Locations</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="number"
            min={0}
            value={minNaira}
            onChange={(e) => setMinNaira(e.target.value)}
            placeholder="Min ₦"
            className="w-28 rounded-xl border border-stone-300 px-3 py-1.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none"
          />
          <span className="text-xs text-slate-400">to</span>
          <input
            type="number"
            min={0}
            value={maxNaira}
            onChange={(e) => setMaxNaira(e.target.value)}
            placeholder="Max ₦"
            className="w-28 rounded-xl border border-stone-300 px-3 py-1.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none"
          />

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              applyFilters({ sort: e.target.value });
            }}
            className="rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-sm text-slate-800 focus:border-orange-500 focus:outline-none"
          >
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetAll}
            className="rounded-xl border border-stone-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-stone-50"
          >
            Clear
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="rounded-xl bg-orange-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-orange-700 disabled:opacity-50"
          >
            {isPending ? "Filtering..." : "Apply Filters"}
          </button>
        </div>
      </div>
    </form>
  );
}
