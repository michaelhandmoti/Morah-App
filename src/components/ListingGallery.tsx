"use client";

import { useState } from "react";

interface ListingGalleryProps {
  title: string;
  images: string[];
}

export function ListingGallery({ title, images }: ListingGalleryProps) {
  const validImages = images.filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);

  if (validImages.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center rounded-xl border border-dashed border-stone-300 bg-stone-50 text-sm text-slate-500">
        No gallery image uploaded
      </div>
    );
  }

  const safeIndex = Math.min(activeIndex, validImages.length - 1);
  const activeImage = validImages[safeIndex];

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-50">
        <img
          src={activeImage}
          alt={`${title} - view ${safeIndex + 1}`}
          className="h-80 w-full object-cover"
        />
      </div>

      {validImages.length > 1 && (
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Gallery ({validImages.length} photos)
          </p>
          <div className="grid grid-cols-4 gap-2">
            {validImages.map((imgUrl, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`overflow-hidden rounded-lg border transition ${
                    isSelected
                      ? "border-orange-600 ring-2 ring-orange-500/25"
                      : "border-stone-200 opacity-75 hover:border-orange-400 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${title} photo ${idx + 1}`}
                    className="h-20 w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
