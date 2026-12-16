"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  formatNairaFromKobo,
  type CartItem,
  type ListingKind,
} from "@/lib/morah-cart";
import { buildListingWhatsAppUrl } from "@/lib/whatsapp";

interface ListingPurchasePanelProps {
  listing: {
    id: string;
    slug: string;
    title: string;
    type: string;
    category: string;
    priceKobo: string;
    stock: number | null;
    durationMinutes: number | null;
    imageUrl: string | null;
    vendor: {
      id: string;
      storeName: string;
      slug: string;
      city: string | null;
      state: string | null;
      isVerified: boolean;
      phone?: string | null;
    };
  };
}

const CART_STORAGE_KEY = "morah_cart_items_v1";

function readCartItems(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function ListingPurchasePanel({ listing }: ListingPurchasePanelProps) {
  const kind: ListingKind =
    listing.type.toUpperCase() === "SERVICE" ? "SERVICE" : "PRODUCT";
  const isService = kind === "SERVICE";
  const maxStock =
    !isService && typeof listing.stock === "number" ? listing.stock : null;
  const isOutOfStock = maxStock !== null && maxStock <= 0;

  const [quantity, setQuantity] = useState(1);
  const [slotLabel, setSlotLabel] = useState("Tomorrow · 10:00 AM");
  const [bookingNotes, setBookingNotes] = useState("");
  const [addedMessage, setAddedMessage] = useState<string | null>(null);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const listingUrl = origin
    ? `${origin}/listings/${listing.slug}`
    : `/listings/${listing.slug}`;

  const supportPhone = process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || null;
  const effectivePhone = listing.vendor.phone || supportPhone;
  const isUsingSupportFallback = !listing.vendor.phone && Boolean(supportPhone);

  const whatsappUrl = buildListingWhatsAppUrl({
    phone: effectivePhone,
    storeName: listing.vendor.storeName,
    listingTitle: isService
      ? `${listing.title} (${slotLabel})`
      : `${listing.title} (Qty: ${quantity})`,
    listingUrl,
    priceLabel: formatNairaFromKobo(listing.priceKobo),
  });

  function handleAddToCart() {
    if (isOutOfStock) return;

    const safeQty =
      maxStock !== null
        ? Math.min(Math.max(1, quantity), maxStock)
        : Math.max(1, quantity);

    try {
      const currentItems = readCartItems();
      const targetSlot = isService ? slotLabel : undefined;
      const trimmedNotes = bookingNotes.trim() || undefined;

      const existingIndex = currentItems.findIndex(
        (item) =>
          item.listingId === listing.id &&
          (item.bookingSlot ?? "") === (targetSlot ?? ""),
      );

      let nextItems: CartItem[];

      if (existingIndex >= 0) {
        const existing = currentItems[existingIndex];
        const nextQty =
          maxStock !== null
            ? Math.min(existing.quantity + safeQty, maxStock)
            : existing.quantity + safeQty;

        nextItems = currentItems.map((item, idx) =>
          idx === existingIndex
            ? {
                ...item,
                quantity: nextQty,
                unitPriceKobo: listing.priceKobo,
                ...(trimmedNotes ? { bookingNotes: trimmedNotes } : {}),
              }
            : item,
        );
      } else {
        const newItem: CartItem = {
          listingId: listing.id,
          vendorId: listing.vendor.id,
          vendorSlug: listing.vendor.slug,
          vendorName: listing.vendor.storeName,
          title: listing.title,
          kind,
          unitPriceKobo: listing.priceKobo,
          quantity: safeQty,
          ...(targetSlot ? { bookingSlot: targetSlot } : {}),
          ...(trimmedNotes ? { bookingNotes: trimmedNotes } : {}),
        };
        nextItems = [...currentItems, newItem];
      }

      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
      window.dispatchEvent(new Event("morah-cart-updated"));

      setAddedMessage(
        isService
          ? `Booked "${listing.title}" (${slotLabel}) into your cart.`
          : `Added ${safeQty} × "${listing.title}" to your cart.`,
      );
    } catch {
      setAddedMessage("Could not update cart storage in this browser.");
    }
  }

  return (
    <div className="space-y-3 rounded-xl border border-stone-200 bg-stone-50/80 p-4">
      {isService ? (
        <div className="space-y-2.5">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Select Session Window ({listing.durationMinutes ?? 60} mins)
            </label>
            <select
              value={slotLabel}
              onChange={(e) => setSlotLabel(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-orange-500 focus:outline-none"
            >
              <option value="Tomorrow · 10:00 AM">Tomorrow · 10:00 AM</option>
              <option value="Tomorrow · 2:00 PM">Tomorrow · 2:00 PM</option>
              <option value="Weekend · 11:00 AM">Weekend · 11:00 AM</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Booking Notes (Optional)
            </label>
            <input
              type="text"
              value={bookingNotes}
              onChange={(e) => setBookingNotes(e.target.value)}
              placeholder="Preferred style, address note, or request..."
              className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs text-slate-800 focus:border-orange-500 focus:outline-none"
            />
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-bold text-slate-700">Quantity</span>
          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              disabled={isOutOfStock || quantity <= 1}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="h-8 w-8 rounded-lg border border-stone-300 bg-white text-sm font-bold text-slate-800 hover:bg-stone-100 disabled:opacity-40"
            >
              −
            </button>
            <span className="w-6 text-center text-sm font-black">
              {quantity}
            </span>
            <button
              type="button"
              disabled={
                isOutOfStock || (maxStock !== null && quantity >= maxStock)
              }
              onClick={() =>
                setQuantity((q) =>
                  maxStock !== null ? Math.min(maxStock, q + 1) : q + 1,
                )
              }
              className="h-8 w-8 rounded-lg border border-stone-300 bg-white text-sm font-bold text-slate-800 hover:bg-stone-100 disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          disabled={isOutOfStock}
          onClick={handleAddToCart}
          className="flex-1 rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {isOutOfStock
            ? "Out of Stock"
            : isService
              ? "Book Slot & Add to Cart"
              : "Add to Cart"}
        </button>

        <Link
          href="/"
          className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 transition hover:border-orange-400 hover:text-orange-600"
        >
          View Cart on Marketplace →
        </Link>
      </div>

      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-600 bg-emerald-50 px-4 py-2.5 text-xs font-extrabold text-emerald-800 transition hover:bg-emerald-100"
        >
          {isUsingSupportFallback
            ? "Ask Morah Support on WhatsApp"
            : "Chat Vendor on WhatsApp"}
        </a>
      )}

      {addedMessage && (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
          {addedMessage}
        </p>
      )}
    </div>
  );
}
