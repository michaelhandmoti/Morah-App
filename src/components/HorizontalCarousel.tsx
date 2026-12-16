"use client";

import { useRef, useState, useEffect, useCallback } from "react";

interface HorizontalCarouselProps {
  children: React.ReactNode;
  ariaLabel: string;
  stepPx?: number;
  className?: string;
  trackClassName?: string;
}

export function HorizontalCarousel({
  children,
  ariaLabel,
  stepPx = 360,
  className = "",
  trackClassName = "grid-flow-col auto-cols-[minmax(240px,1fr)] sm:auto-cols-[minmax(270px,1fr)]",
}: HorizontalCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const syncButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    syncButtons();
    window.addEventListener("resize", syncButtons);
    return () => window.removeEventListener("resize", syncButtons);
  }, [syncButtons, children]);

  function scrollByStep(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * stepPx, behavior: "smooth" });
  }

  return (
    <div
      className={`relative ${className}`}
      role="region"
      aria-label={ariaLabel}
    >
      <div
        ref={trackRef}
        onScroll={syncButtons}
        className={`grid gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${trackClassName}`}
      >
        {children}
      </div>

      {canPrev && (
        <button
          type="button"
          onClick={() => scrollByStep(-1)}
          aria-label={`Previous ${ariaLabel}`}
          className="hidden sm:flex items-center justify-center absolute left-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full border border-stone-200 bg-white/95 text-slate-800 shadow-sm hover:bg-orange-50 hover:border-orange-300 transition"
        >
          ←
        </button>
      )}

      {canNext && (
        <button
          type="button"
          onClick={() => scrollByStep(1)}
          aria-label={`Next ${ariaLabel}`}
          className="hidden sm:flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full border border-stone-200 bg-white/95 text-slate-800 shadow-sm hover:bg-orange-50 hover:border-orange-300 transition"
        >
          →
        </button>
      )}
    </div>
  );
}
