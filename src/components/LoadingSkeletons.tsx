export function MarketplaceLoadingSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-6" aria-busy="true">
      <div className="h-1 w-full overflow-hidden rounded-full bg-orange-100">
        <div className="h-full w-1/2 rounded-full bg-orange-500 animate-pulse" />
      </div>

      <div className="flex items-center justify-between">
        <div className="h-7 w-48 rounded-lg bg-stone-200 animate-pulse" />
        <div className="h-9 w-28 rounded-xl bg-orange-100 animate-pulse" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-stone-200 bg-white p-4 space-y-3 shadow-2xs"
          >
            <div className="h-44 w-full rounded-xl bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 animate-pulse" />
            <div className="h-4 w-3/4 rounded bg-stone-200 animate-pulse" />
            <div className="h-3 w-1/2 rounded bg-stone-100 animate-pulse" />
            <div className="flex items-center justify-between pt-2">
              <div className="h-5 w-24 rounded bg-orange-100 animate-pulse" />
              <div className="h-8 w-20 rounded-lg bg-stone-200 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DetailPageLoadingSkeleton() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-5" aria-busy="true">
      <div className="h-1 w-full overflow-hidden rounded-full bg-orange-100">
        <div className="h-full w-2/3 rounded-full bg-orange-500 animate-pulse" />
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
        <div className="h-7 w-64 rounded-lg bg-stone-200 animate-pulse" />
        <div className="h-4 w-40 rounded bg-stone-100 animate-pulse" />
        <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
          <div className="h-12 rounded-xl bg-stone-100 animate-pulse" />
          <div className="h-12 rounded-xl bg-stone-100 animate-pulse" />
          <div className="h-12 rounded-xl bg-stone-100 animate-pulse" />
        </div>
      </div>
      <div className="h-48 rounded-2xl border border-stone-200 bg-white p-6 animate-pulse" />
    </div>
  );
}
