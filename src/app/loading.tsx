export default function MarketplaceLoading() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8 animate-pulse">
        <div className="h-12 w-full rounded-2xl bg-stone-200/70" />
        <div className="h-64 w-full rounded-3xl bg-stone-200/80" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-72 rounded-2xl border border-stone-200 bg-white p-4 space-y-3"
            >
              <div className="h-36 w-full rounded-xl bg-stone-200/70" />
              <div className="h-4 w-2/3 rounded bg-stone-200/70" />
              <div className="h-4 w-1/2 rounded bg-stone-200/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
