"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { MorahLogo } from "@/components/MorahLogo";
import { useRouter } from "next/navigation";
import { MarketplaceFilterBar } from "@/components/MarketplaceFilterBar";
import { HorizontalCarousel } from "@/components/HorizontalCarousel";
import { MarketplaceFooter } from "@/components/MarketplaceFooter";
import { buildSupportWhatsAppUrl } from "@/lib/whatsapp";
import { NIGERIA_STATES } from "@/lib/nigeria-states";
import { type CartItem } from "@/lib/morah-cart";

const CART_STORAGE_KEY = "morah_cart_items_v1";

export interface SerializedSessionUser {
  id: string;
  fullName: string;
  email: string;
  phone?: string | null;
  vendorSlug?: string | null;
}

export interface SerializedVendor {
  id: string;
  storeName: string;
  slug: string;
  tagline: string | null;
  city: string | null;
  state: string | null;
  isVerified: boolean;
  phone?: string | null;
}

export interface SerializedListing {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  type: string;
  category: string;
  priceKobo: string;
  stock: number | null;
  imageUrl: string | null;
  vendorId: string;
  vendor: SerializedVendor;
}

interface SlotOption {
  label: string;
  iso: string;
}

interface CartEntry {
  listing: SerializedListing;
  quantity: number;
  bookingSlot?: SlotOption;
  bookingNotes?: string;
}

interface MarketplaceClientProps {
  initialVendors: SerializedVendor[];
  initialListings: SerializedListing[];
  categories?: string[];
  cities?: string[];
  currentUser?: SerializedSessionUser | null;
  defaultBuyerId?: string;
  defaultBuyerEmail?: string;
}

function SearchMagnifierIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function formatNaira(
  koboInput: bigint | string | number | undefined | null,
): string {
  try {
    let kobo = BigInt(0);
    if (typeof koboInput === "bigint") {
      kobo = koboInput;
    } else if (typeof koboInput === "number" && Number.isFinite(koboInput)) {
      kobo = BigInt(Math.trunc(koboInput));
    } else if (typeof koboInput === "string") {
      const digits = koboInput.replace(/[^0-9-]/g, "");
      if (digits && digits !== "-") {
        kobo = BigInt(digits);
      }
    }

    const wholeNaira = kobo / BigInt(100);
    const remKobo = kobo % BigInt(100);
    const absRem = remKobo < BigInt(0) ? -remKobo : remKobo;
    const formattedWhole = wholeNaira
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    if (absRem === BigInt(0)) {
      return "₦" + formattedWhole;
    }
    return "₦" + formattedWhole + "." + absRem.toString().padStart(2, "0");
  } catch {
    return "₦0";
  }
}

function buildUpcomingSlots(): SlotOption[] {
  return [
    {
      label: "Tomorrow · 10:00 AM",
      iso: "Tomorrow · 10:00 AM",
    },
    {
      label: "Tomorrow · 2:00 PM",
      iso: "Tomorrow · 2:00 PM",
    },
    {
      label: "In 2 Days · 11:30 AM",
      iso: "In 2 Days · 11:30 AM",
    },
    {
      label: "Weekend · 11:00 AM",
      iso: "Weekend · 11:00 AM",
    },
  ];
}

const SLIDES = [
  {
    id: "multi-store",
    badge: "One Cart · Multiple Vendors",
    title: "Shop stores & book services in one checkout.",
    subtitle:
      "Add physical items and appointment slots from different Nigerian vendors—each store receives its own sub-order automatically.",
    ctaLabel: "Explore All Listings",
    gradient: "from-orange-600 via-orange-500 to-amber-500",
    tag: "Split Sub-Orders",
    metric: "Instant NGN Checkout",
  },
  {
    id: "slots-delivery",
    badge: "Products + Bookable Slots",
    title: "Fast local delivery & scheduled sessions.",
    subtitle:
      "Pick a preferred time slot on services or get doorstep dispatch on verified products across cities.",
    ctaLabel: "Browse Bookable Services",
    gradient: "from-slate-900 via-slate-800 to-orange-700",
    tag: "Live Slot Picker",
    metric: "Verified Vendors",
  },
  {
    id: "protected-pay",
    badge: "Escrow-Protected Checkout",
    title: "Pay once. Release only when delivered.",
    subtitle:
      "Your payment stays protected until you confirm receipt or service completion—then vendor payouts unlock cleanly.",
    ctaLabel: "View Active Catalog",
    gradient: "from-orange-800 via-orange-700 to-amber-600",
    tag: "Escrow Held",
    metric: "Transparent Ledger",
  },
];

function getItemVisual(listing: SerializedListing): string {
  const hay = (
    listing.title +
    " " +
    listing.category +
    " " +
    listing.type
  ).toLowerCase();
  if (
    hay.includes("hair") ||
    hay.includes("salon") ||
    hay.includes("beauty") ||
    hay.includes("skin")
  ) {
    return "✨";
  }
  if (
    hay.includes("camera") ||
    hay.includes("photo") ||
    hay.includes("studio") ||
    hay.includes("video")
  ) {
    return "📸";
  }
  if (
    hay.includes("phone") ||
    hay.includes("tech") ||
    hay.includes("audio") ||
    hay.includes("laptop")
  ) {
    return "🎧";
  }
  if (
    hay.includes("food") ||
    hay.includes("kitchen") ||
    hay.includes("coffee") ||
    hay.includes("bake")
  ) {
    return "🍲";
  }
  if (
    hay.includes("fashion") ||
    hay.includes("wear") ||
    hay.includes("shoe") ||
    hay.includes("bag")
  ) {
    return "🛍️";
  }
  return String(listing.type).toUpperCase() === "SERVICE" ? "🗓️" : "📦";
}

function getMaxStockForListing(item: SerializedListing): number | null {
  const isProduct = String(item.type).toUpperCase() === "PRODUCT";
  if (!isProduct || typeof item.stock !== "number") {
    return null;
  }
  return Math.max(0, item.stock);
}

function getTotalInCartForListing(
  cartMap: Record<string, CartEntry>,
  listingId: string,
): number {
  let total = 0;
  for (const entry of Object.values(cartMap)) {
    if (entry.listing.id === listingId) {
      total += entry.quantity;
    }
  }
  return total;
}

function mapStorageItemsToCartMap(
  items: CartItem[],
  listingsById: Map<string, SerializedListing>,
): Record<string, CartEntry> {
  const next: Record<string, CartEntry> = {};
  for (const raw of items) {
    if (
      !raw?.listingId ||
      typeof raw.quantity !== "number" ||
      raw.quantity <= 0
    ) {
      continue;
    }
    const found = listingsById.get(raw.listingId);
    const listing: SerializedListing = found ?? {
      id: raw.listingId,
      slug: raw.listingId,
      title: raw.title,
      description: null,
      type: raw.kind,
      category: "General",
      priceKobo: raw.unitPriceKobo,
      stock: null,
      imageUrl: null,
      vendorId: raw.vendorId,
      vendor: {
        id: raw.vendorId,
        storeName: raw.vendorName,
        slug: raw.vendorSlug,
        tagline: null,
        city: null,
        state: null,
        isVerified: false,
      },
    };

    const isService = String(listing.type).toUpperCase() === "SERVICE";
    const slotValue = raw.bookingSlot?.trim();
    const bookingSlot: SlotOption | undefined =
      isService && slotValue ? { label: slotValue, iso: slotValue } : undefined;
    const cartKey =
      listing.id + "::" + (bookingSlot ? bookingSlot.iso : "item");

    next[cartKey] = {
      listing,
      quantity: raw.quantity,
      ...(bookingSlot ? { bookingSlot } : {}),
      ...(raw.bookingNotes ? { bookingNotes: raw.bookingNotes } : {}),
    };
  }
  return next;
}

function mapCartMapToStorageItems(
  cartMap: Record<string, CartEntry>,
): CartItem[] {
  return Object.values(cartMap).map((entry) => {
    const kind =
      String(entry.listing.type).toUpperCase() === "SERVICE"
        ? "SERVICE"
        : "PRODUCT";
    return {
      listingId: entry.listing.id,
      vendorId: entry.listing.vendor?.id || entry.listing.vendorId,
      vendorSlug: entry.listing.vendor?.slug || "",
      vendorName: entry.listing.vendor?.storeName || "Morah Store",
      title: entry.listing.title,
      kind,
      unitPriceKobo: entry.listing.priceKobo,
      quantity: entry.quantity,
      ...(entry.bookingSlot ? { bookingSlot: entry.bookingSlot.label } : {}),
      ...(entry.bookingNotes ? { bookingNotes: entry.bookingNotes } : {}),
    };
  });
}

export function MarketplaceClient({
  initialVendors,
  initialListings,
  categories: serverCategories = [],
  cities: serverCities = [],
  currentUser = null,
  defaultBuyerId = "",
  defaultBuyerEmail = "",
}: MarketplaceClientProps) {
  const router = useRouter();
  const vendors = Array.isArray(initialVendors) ? initialVendors : [];
  const listings = Array.isArray(initialListings) ? initialListings : [];
  const timeSlots = useMemo(() => buildUpcomingSlots(), []);

  const listingsById = useMemo(() => {
    const map = new Map<string, SerializedListing>();
    for (const item of listings) {
      map.set(item.id, item);
    }
    return map;
  }, [listings]);

  const [slideIndex, setSlideIndex] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [vendorSlug, setVendorSlug] = useState("all");
  const [typeFilter, setTypeFilter] = useState<"ALL" | "PRODUCT" | "SERVICE">(
    "ALL",
  );
  const [slotsByListing, setSlotsByListing] = useState<Record<string, string>>(
    {},
  );
  const [cart, setCart] = useState<Record<string, CartEntry>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [timerSec, setTimerSec] = useState(4 * 3600 + 27 * 60 + 45);
  const isSyncingFromStorage = useRef(false);

  const [customerName, setCustomerName] = useState(currentUser?.fullName ?? "");
  const [customerEmail, setCustomerEmail] = useState(
    currentUser?.email ?? defaultBuyerEmail,
  );
  const [customerPhone, setCustomerPhone] = useState(currentUser?.phone ?? "");
  const [deliveryAddress, setDeliveryAddress] = useState(
    "14 Admiralty Way, Lekki Phase 1",
  );
  const [deliveryCity, setDeliveryCity] = useState("Lagos");
  const [deliveryState, setDeliveryState] = useState("Lagos");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const syncCartFromLocalStorage = useCallback(() => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as CartItem[]) : [];
      isSyncingFromStorage.current = true;
      setCart(
        mapStorageItemsToCartMap(
          Array.isArray(parsed) ? parsed : [],
          listingsById,
        ),
      );
    } catch {
      // Ignore storage access errors
    }
  }, [listingsById]);

  useEffect(() => {
    syncCartFromLocalStorage();
    window.addEventListener("morah-cart-updated", syncCartFromLocalStorage);
    window.addEventListener("storage", syncCartFromLocalStorage);
    return () => {
      window.removeEventListener(
        "morah-cart-updated",
        syncCartFromLocalStorage,
      );
      window.removeEventListener("storage", syncCartFromLocalStorage);
    };
  }, [syncCartFromLocalStorage]);

  const persistCart = useCallback((nextCart: Record<string, CartEntry>) => {
    try {
      const serialized = mapCartMapToStorageItems(nextCart);
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const firstName = currentUser?.fullName
    ? currentUser.fullName.trim().split(/\s+/)[0]
    : null;

  const handleSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await fetch("/api/auth/customer", { method: "DELETE" });
      setMobileMenuOpen(false);
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimerSec((prev) => (prev > 0 ? prev - 1 : 4 * 3600));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  const countdownLabel = useMemo(() => {
    const h = Math.floor(timerSec / 3600);
    const m = Math.floor((timerSec % 3600) / 60);
    const s = timerSec % 60;
    return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
  }, [timerSec]);

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    for (const item of listings) {
      if (item && item.category) set.add(String(item.category));
    }
    return Array.from(set);
  }, [listings]);

  const filterBarCategories = useMemo(() => {
    if (serverCategories.length > 0) return serverCategories;
    return categories.filter((c) => c !== "All");
  }, [serverCategories, categories]);

  const filterBarCities = useMemo(() => {
    if (serverCities.length > 0) return serverCities;
    const set = new Set<string>();
    for (const v of vendors) {
      if (v.city) set.add(v.city);
    }
    return Array.from(set);
  }, [serverCities, vendors]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return listings.filter((item) => {
      if (!item) return false;
      const okType =
        typeFilter === "ALL" || String(item.type).toUpperCase() === typeFilter;
      const okCat = category === "All" || item.category === category;
      const okVendor = vendorSlug === "all" || item.vendor?.slug === vendorSlug;
      const okQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.description ?? "").toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.vendor?.storeName ?? "").toLowerCase().includes(q);
      return okType && okCat && okVendor && okQuery;
    });
  }, [listings, typeFilter, category, vendorSlug, searchQuery]);

  const trendingItems = useMemo(() => listings.slice(0, 3), [listings]);

  const addItemToCart = (item: SerializedListing, chosenIso?: string) => {
    const maxStock = getMaxStockForListing(item);
    if (maxStock !== null && maxStock <= 0) {
      setCheckoutError(`"${item.title}" is out of stock.`);
      return;
    }

    const isService = String(item.type).toUpperCase() === "SERVICE";
    const selectedIso =
      chosenIso || slotsByListing[item.id] || timeSlots[0].iso;
    const slotObj = isService
      ? timeSlots.find((s) => s.iso === selectedIso) || timeSlots[0]
      : undefined;
    const cartKey = item.id + "::" + (slotObj ? slotObj.iso : "item");

    let hitLimit = false;

    setCart((prev) => {
      const currentTotal = getTotalInCartForListing(prev, item.id);
      if (maxStock !== null && currentTotal >= maxStock) {
        hitLimit = true;
        return prev;
      }

      const existing = prev[cartKey];
      const nextCart = {
        ...prev,
        [cartKey]: {
          listing: item,
          quantity: (existing?.quantity ?? 0) + 1,
          bookingSlot: slotObj,
        },
      };
      persistCart(nextCart);
      return nextCart;
    });

    if (hitLimit) {
      setCheckoutError(
        `Only ${maxStock} unit(s) of "${item.title}" available in stock.`,
      );
      return;
    }

    setCheckoutError(null);
    setAddedId(item.id);
    setToastMessage(`Added "${item.title}" to cart`);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === item.id ? null : curr));
    }, 900);
  };

  const adjustQuantity = (cartKey: string, delta: number) => {
    setCart((prev) => {
      const current = prev[cartKey];
      if (!current) return prev;
      const nextQty = current.quantity + delta;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[cartKey];
        persistCart(next);
        return next;
      }

      const maxStock = getMaxStockForListing(current.listing);
      if (maxStock !== null && delta > 0) {
        const otherQty = Object.entries(prev)
          .filter(
            ([k, entry]) =>
              k !== cartKey && entry.listing.id === current.listing.id,
          )
          .reduce((sum, [, entry]) => sum + entry.quantity, 0);

        if (otherQty + nextQty > maxStock) {
          return prev;
        }
      }

      const next = {
        ...prev,
        [cartKey]: { ...current, quantity: nextQty },
      };
      persistCart(next);
      return next;
    });
  };

  const cartList = useMemo(() => Object.entries(cart), [cart]);

  const totalCount = useMemo(
    () => cartList.reduce((acc, [, entry]) => acc + entry.quantity, 0),
    [cartList],
  );

  const totalAmountKobo = useMemo(
    () =>
      cartList.reduce((acc, [, entry]) => {
        try {
          return acc + BigInt(entry.listing.priceKobo) * BigInt(entry.quantity);
        } catch {
          return acc;
        }
      }, BigInt(0)),
    [cartList],
  );

  const vendorGroups = useMemo(() => {
    const map = new Map<
      string,
      {
        vendor: SerializedVendor;
        rows: Array<{ key: string; entry: CartEntry }>;
        subtotalKobo: bigint;
      }
    >();

    for (const [key, entry] of cartList) {
      const v = entry.listing.vendor;
      const vKey = v?.id || v?.slug || "vendor";
      let lineTotal = BigInt(0);
      try {
        lineTotal = BigInt(entry.listing.priceKobo) * BigInt(entry.quantity);
      } catch {
        lineTotal = BigInt(0);
      }

      const found = map.get(vKey);
      if (found) {
        found.rows.push({ key, entry });
        found.subtotalKobo += lineTotal;
      } else {
        map.set(vKey, {
          vendor: v,
          rows: [{ key, entry }],
          subtotalKobo: lineTotal,
        });
      }
    }

    return Array.from(map.values());
  }, [cartList]);

  const supportWhatsappUrl = buildSupportWhatsAppUrl({
    context: "Multi-Store Cart Checkout",
  });

  const handleCheckoutSubmit = async () => {
    if (totalCount === 0 || isCheckingOut) return;
    setCheckoutError(null);

    if (!customerName.trim()) {
      setCheckoutError("Enter the buyer's full name.");
      return;
    }

    if (!customerEmail.trim() || !customerEmail.includes("@")) {
      setCheckoutError("Enter a valid email address for Paystack receipt.");
      return;
    }

    if (customerPhone.trim().length < 7) {
      setCheckoutError("Enter a valid phone number for delivery or booking.");
      return;
    }

    const effectiveBuyerId = currentUser?.id || defaultBuyerId;
    if (!effectiveBuyerId) {
      setCheckoutError(
        "No buyer account found in database. Seed a User first.",
      );
      return;
    }

    setIsCheckingOut(true);
    try {
      const itemsPayload = cartList.map(([, entry]) => {
        const isService =
          String(entry.listing.type).toUpperCase() === "SERVICE";
        return {
          listingId: entry.listing.id,
          quantity: entry.quantity,
          fulfillment: isService ? "SERVICE_BOOKING" : "DELIVERY",
          bookingSlot: entry.bookingSlot?.iso,
          ...(entry.bookingNotes ? { bookingNotes: entry.bookingNotes } : {}),
        };
      });

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyerId: effectiveBuyerId,
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          customerPhone: customerPhone.trim(),
          deliveryAddress: deliveryAddress.trim() || undefined,
          deliveryCity: deliveryCity.trim() || undefined,
          deliveryState: deliveryState.trim() || undefined,
          items: itemsPayload,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setCheckoutError(data?.error || "Checkout initialization failed.");
        setIsCheckingOut(false);
        return;
      }

      setCart({});
      persistCart({});
      setCartOpen(false);

      if (data.authorizationUrl && typeof data.authorizationUrl === "string") {
        window.location.href = data.authorizationUrl;
        return;
      }

      if (data.orderNumber) {
        router.push("/orders/" + data.orderNumber);
      }
    } catch {
      setCheckoutError("Network error while starting checkout.");
      setIsCheckingOut(false);
    }
  };

  const activeSlideData = SLIDES[slideIndex] ?? SLIDES[0];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 selection:bg-orange-200 selection:text-slate-950">
      <header className="sticky top-0 z-30 border-b border-stone-200/90 bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link href="/" className="group inline-flex items-center shrink-0">
              <MorahLogo size={72} priority />
            </Link>

            <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold text-slate-600">
              <a href="#catalog" className="hover:text-orange-600 transition">
                Explore
              </a>
              <a href="#trending" className="hover:text-orange-600 transition">
                Hot Picks
              </a>
              <a href="#stores" className="hover:text-orange-600 transition">
                Stores
              </a>
              <Link href="/orders" className="hover:text-orange-600 transition">
                Track Orders
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {searchOpen ? (
              <div className="flex items-center gap-2 rounded-full border border-orange-300 bg-white px-3.5 py-1.5 shadow-2xs focus-within:ring-2 focus-within:ring-orange-500/20">
                <SearchMagnifierIcon className="h-4 w-4 shrink-0 text-orange-600" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search items, slots, stores..."
                  className="w-32 sm:w-48 bg-transparent text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSearchOpen(false);
                  }}
                  className="text-xs font-bold text-slate-400 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-slate-700 hover:border-orange-300 hover:text-orange-600 transition"
                aria-label="Search marketplace"
              >
                <SearchMagnifierIcon className="h-4 w-4" />
              </button>
            )}

            {currentUser ? (
              <div className="hidden md:flex items-center gap-2">
                <span className="px-2 text-xs font-bold text-slate-700">
                  Hi, {firstName}
                </span>
                <Link
                  href="/orders"
                  className="rounded-full border border-stone-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-orange-300 hover:text-orange-600 transition"
                >
                  My Orders
                </Link>
                {currentUser.vendorSlug ? (
                  <Link
                    href={`/vendors/${currentUser.vendorSlug}/dashboard`}
                    className="rounded-full border border-slate-900 bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 transition"
                  >
                    Vendor Dashboard
                  </Link>
                ) : (
                  <Link
                    href="/vendors/register"
                    className="rounded-full border border-orange-200 bg-orange-50 px-3.5 py-2 text-xs font-bold text-orange-700 hover:bg-orange-100 transition"
                  >
                    Become a Vendor
                  </Link>
                )}
                <button
                  type="button"
                  disabled={isSigningOut}
                  onClick={handleSignOut}
                  className="rounded-full border border-stone-200 bg-white px-3 py-2 text-xs font-bold text-slate-500 hover:border-red-200 hover:text-red-600 transition disabled:opacity-50"
                >
                  {isSigningOut ? "..." : "Sign Out"}
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  href="/login"
                  className="rounded-full border border-stone-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-orange-300 hover:text-orange-600 transition"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="rounded-full border border-orange-200 bg-orange-50 px-3.5 py-2 text-xs font-bold text-orange-700 hover:bg-orange-100 transition"
                >
                  Customer Sign Up
                </Link>
                <Link
                  href="/vendors/register"
                  className="rounded-full border border-slate-900 bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 transition"
                >
                  Become a Vendor
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-orange-700 transition active:scale-95"
            >
              <span>Cart</span>
              <span
                className={
                  "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-black transition-transform " +
                  (totalCount > 0
                    ? "bg-white text-orange-700 scale-105"
                    : "bg-white/20 text-white")
                }
              >
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-slate-700 hover:border-orange-300"
              aria-label="Toggle account menu"
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-stone-200 bg-white px-4 py-3 md:hidden space-y-2.5">
            <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-600 pb-2 border-b border-stone-100">
              <a
                href="#catalog"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-orange-600"
              >
                Explore
              </a>
              <a
                href="#trending"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-orange-600"
              >
                Hot Picks
              </a>
              <a
                href="#stores"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-orange-600"
              >
                Stores
              </a>
              <Link
                href="/orders"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-orange-600"
              >
                Track Orders
              </Link>
            </div>
            {currentUser ? (
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-700">
                  Signed in as {currentUser.fullName}
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <Link
                    href="/orders"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-center text-xs font-bold text-slate-800"
                  >
                    My Orders
                  </Link>
                  {currentUser.vendorSlug ? (
                    <Link
                      href={`/vendors/${currentUser.vendorSlug}/dashboard`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-xl bg-slate-900 px-3.5 py-2 text-center text-xs font-bold text-white"
                    >
                      Vendor Dashboard
                    </Link>
                  ) : (
                    <Link
                      href="/vendors/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2 text-center text-xs font-bold text-orange-700"
                    >
                      Become a Vendor
                    </Link>
                  )}
                  <button
                    type="button"
                    disabled={isSigningOut}
                    onClick={handleSignOut}
                    className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-center text-xs font-bold text-red-700"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-center text-xs font-bold text-slate-800 hover:border-orange-300"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2 text-center text-xs font-bold text-orange-700"
                >
                  Customer Sign Up
                </Link>
                <Link
                  href="/vendors/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl bg-slate-900 px-3.5 py-2 text-center text-xs font-bold text-white"
                >
                  Become a Vendor
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-12">
        <section className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-sm">
          <div
            key={activeSlideData.id}
            className={
              "morah-slide-enter relative bg-gradient-to-br " +
              activeSlideData.gradient +
              " p-6 sm:p-10 lg:p-12 text-white"
            }
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wide backdrop-blur-xs">
                  <span className="h-2 w-2 rounded-full bg-orange-200" />
                  <span>{activeSlideData.badge}</span>
                </div>

                <h1 className="text-3xl font-black tracking-tight sm:text-5xl leading-[1.08]">
                  {activeSlideData.title}
                </h1>

                <p className="max-w-xl text-sm sm:text-base text-white/90 leading-relaxed">
                  {activeSlideData.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#catalog"
                    onClick={() => {
                      if (activeSlideData.id === "slots-delivery") {
                        setTypeFilter("SERVICE");
                      }
                    }}
                    className="rounded-xl bg-white px-5 py-3 text-xs sm:text-sm font-extrabold text-slate-900 shadow-sm hover:bg-orange-50 transition active:scale-95"
                  >
                    {activeSlideData.ctaLabel} →
                  </a>
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className="rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-xs sm:text-sm font-bold text-white backdrop-blur-xs hover:bg-white/20 transition"
                  >
                    Open Multi-Store Cart ({totalCount})
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/20 bg-slate-950/45 p-5 backdrop-blur-md space-y-4">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="rounded-md bg-orange-500/25 px-2.5 py-1 text-orange-200">
                      {activeSlideData.tag}
                    </span>
                    <span className="text-white/80">
                      {activeSlideData.metric}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      {
                        num: "01",
                        title: "Single Naira Checkout",
                        sub: "Pay once for items & bookings",
                        active: slideIndex === 0,
                      },
                      {
                        num: "02",
                        title: "Vendor Dispatch & Slots",
                        sub: "Each store fulfills its sub-order",
                        active: slideIndex === 1,
                      },
                      {
                        num: "03",
                        title: "Buyer Confirm & Payout",
                        sub: "Funds unlock on completion",
                        active: slideIndex === 2,
                      },
                    ].map((step) => (
                      <div
                        key={step.num}
                        className={
                          "flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-all duration-300 " +
                          (step.active
                            ? "border-orange-300/80 bg-white/15 scale-[1.01]"
                            : "border-white/10 bg-white/5 opacity-80")
                        }
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-600 text-xs font-black text-white">
                            {step.num}
                          </span>
                          <div>
                            <p className="text-xs font-extrabold text-white">
                              {step.title}
                            </p>
                            <p className="text-[11px] text-white/75">
                              {step.sub}
                            </p>
                          </div>
                        </div>
                        <span className="h-2.5 w-2.5 rounded-full bg-orange-300" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {SLIDES.map((s, idx) => {
                const selected = idx === slideIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className="group text-left focus:outline-none"
                  >
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/25">
                      <div
                        className={
                          "h-full rounded-full bg-orange-300 transition-all duration-500 " +
                          (selected ? "w-full" : "w-0 group-hover:w-1/3")
                        }
                      />
                    </div>
                    <p
                      className={
                        "mt-2 text-xs font-bold truncate " +
                        (selected ? "text-white" : "text-white/65")
                      }
                    >
                      {s.badge}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {trendingItems.length > 0 && (
          <section id="trending" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                  Trending Now
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-extrabold text-orange-700">
                  <span>Ends in</span>
                  <span className="font-mono">{countdownLabel}</span>
                </span>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                1-tap add from active vendor stores
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {trendingItems.map((item) => {
                const isAdded = addedId === item.id;
                const maxStock = getMaxStockForListing(item);
                const isOutOfStock = maxStock !== null && maxStock <= 0;
                const reachedMaxStock =
                  maxStock !== null &&
                  getTotalInCartForListing(cart, item.id) >= maxStock;

                return (
                  <div
                    key={item.id}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-50 to-amber-100 text-2xl transition-transform duration-300 group-hover:scale-105">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="h-full w-full rounded-2xl object-cover"
                          />
                        ) : (
                          <span>{getItemVisual(item)}</span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-orange-600 truncate">
                          {item.vendor?.storeName ?? "Morah Store"}
                        </p>
                        <h3 className="text-sm font-extrabold text-slate-900 truncate">
                          <Link
                            href={`/listings/${item.slug}`}
                            className="hover:text-orange-600 transition"
                          >
                            {item.title}
                          </Link>
                        </h3>
                        <p className="mt-0.5 text-sm font-black text-slate-900">
                          {formatNaira(item.priceKobo)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isOutOfStock || reachedMaxStock}
                      onClick={() => addItemToCart(item)}
                      className={
                        "shrink-0 rounded-xl px-3.5 py-2 text-xs font-extrabold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 " +
                        (isAdded
                          ? "bg-orange-700 text-white"
                          : "bg-orange-600 text-white hover:bg-orange-700")
                      }
                    >
                      {isOutOfStock
                        ? "Sold Out"
                        : reachedMaxStock
                          ? "Max"
                          : isAdded
                            ? "Added ✓"
                            : "+ Add"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {vendors.length > 0 && (
          <section id="stores" className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                Shop by Vendor Store
              </h2>
              {vendorSlug !== "all" && (
                <button
                  type="button"
                  onClick={() => setVendorSlug("all")}
                  className="text-xs font-bold text-orange-600 hover:underline"
                >
                  Show all stores
                </button>
              )}
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2">
              <button
                type="button"
                onClick={() => setVendorSlug("all")}
                className={
                  "shrink-0 rounded-2xl border px-4 py-3 text-left transition " +
                  (vendorSlug === "all"
                    ? "border-orange-600 bg-orange-600 text-white shadow-xs"
                    : "border-stone-200 bg-white text-slate-800 hover:border-orange-300")
                }
              >
                <p className="text-xs font-extrabold">All Vendors</p>
                <p
                  className={
                    "text-[11px] " +
                    (vendorSlug === "all" ? "text-white/80" : "text-slate-500")
                  }
                >
                  {listings.length} active listings
                </p>
              </button>

              {vendors.map((v) => {
                const active = vendorSlug === v.slug;
                return (
                  <div
                    key={v.id}
                    className={
                      "shrink-0 rounded-2xl border px-4 py-3 transition flex items-center gap-3 " +
                      (active
                        ? "border-orange-600 bg-orange-50/80 shadow-xs"
                        : "border-stone-200 bg-white hover:border-orange-300")
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setVendorSlug(active ? "all" : v.slug)}
                      className="text-left"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-extrabold text-slate-900">
                          {v.storeName}
                        </span>
                        {v.isVerified && (
                          <span className="rounded-full bg-orange-100 px-1.5 py-0.5 text-[10px] font-bold text-orange-800">
                            Verified
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {[v.city, v.state].filter(Boolean).join(", ") ||
                          "Nigeria"}
                      </p>
                    </button>

                    <Link
                      href={"/vendors/" + v.slug}
                      className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:border-orange-400 hover:text-orange-600 transition"
                    >
                      Store →
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <section id="catalog" className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">
                Products &amp; Bookable Services
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Showing {filtered.length} of {listings.length} active listings
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1 shadow-2xs self-start">
              {(
                [
                  { id: "ALL", label: "Everything" },
                  { id: "PRODUCT", label: "Products" },
                  { id: "SERVICE", label: "Services & Slots" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTypeFilter(tab.id)}
                  className={
                    "rounded-lg px-3.5 py-1.5 text-xs font-extrabold transition " +
                    (typeFilter === tab.id
                      ? "bg-orange-600 text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-900")
                  }
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <MarketplaceFilterBar
            categories={filterBarCategories}
            cities={filterBarCities}
          />

          <HorizontalCarousel ariaLabel="Marketplace categories">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <div key={cat} className="snap-start h-full shrink-0">
                  <button
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={
                      "rounded-full px-4 py-1.5 text-xs font-bold transition " +
                      (active
                        ? "bg-orange-600 text-white"
                        : "border border-stone-200 bg-white text-slate-700 hover:border-orange-300")
                    }
                  >
                    {cat}
                  </button>
                </div>
              );
            })}
          </HorizontalCarousel>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center space-y-3">
              <p className="text-base font-extrabold text-slate-800">
                No matching products or services found
              </p>
              <p className="text-xs text-slate-500">
                Try clearing your search or switching categories and filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCategory("All");
                  setVendorSlug("all");
                  setTypeFilter("ALL");
                }}
                className="rounded-xl bg-orange-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-orange-700 transition"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => {
                const isService = String(item.type).toUpperCase() === "SERVICE";
                const maxStock = getMaxStockForListing(item);
                const isOutOfStock = maxStock !== null && maxStock <= 0;
                const inCartCount = getTotalInCartForListing(cart, item.id);
                const reachedMaxStock =
                  maxStock !== null && inCartCount >= maxStock;
                const chosenSlot = slotsByListing[item.id] || timeSlots[0].iso;
                const isAdded = addedId === item.id;

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
                  >
                    <div className="space-y-3.5">
                      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-orange-50 via-amber-50/60 to-stone-100 text-4xl">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <span>{getItemVisual(item)}</span>
                        )}
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-800 shadow-2xs">
                          {isService ? "Service Slot" : "Product"}
                        </span>
                        <span className="absolute right-2.5 top-2.5 rounded-full bg-orange-600/95 px-2.5 py-1 text-[10px] font-bold text-white">
                          {item.category}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 text-xs">
                        <Link
                          href={"/vendors/" + item.vendor?.slug}
                          className="font-bold text-orange-700 hover:underline truncate"
                        >
                          {item.vendor?.storeName ?? "Morah Store"}
                        </Link>
                        <span className="shrink-0 text-[11px] text-slate-400">
                          {[item.vendor?.city, item.vendor?.state]
                            .filter(Boolean)
                            .join(", ")}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                          <Link
                            href={`/listings/${item.slug}`}
                            className="hover:text-orange-600 transition"
                          >
                            {item.title}
                          </Link>
                        </h3>
                        {item.description && (
                          <p className="mt-1 line-clamp-2 text-xs text-slate-500 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                        <Link
                          href={`/listings/${item.slug}`}
                          className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-orange-600 hover:underline"
                        >
                          View More Details →
                        </Link>
                      </div>

                      {isService && (
                        <div className="space-y-1">
                          <label className="block text-[11px] font-bold text-slate-600">
                            Preferred Time Slot
                          </label>
                          <select
                            value={chosenSlot}
                            onChange={(e) =>
                              setSlotsByListing((prev) => ({
                                ...prev,
                                [item.id]: e.target.value,
                              }))
                            }
                            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-slate-800 focus:border-orange-500 focus:bg-white focus:outline-none"
                          >
                            {timeSlots.map((slot) => (
                              <option key={slot.iso} value={slot.iso}>
                                {slot.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-100 pt-3.5">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Price
                        </p>
                        <p className="text-base font-black text-slate-900">
                          {formatNaira(item.priceKobo)}
                        </p>
                        {!isService && maxStock !== null && (
                          <p
                            className={
                              "text-[11px] font-bold " +
                              (isOutOfStock
                                ? "text-red-600"
                                : maxStock <= 3
                                  ? "text-amber-700"
                                  : "text-emerald-700")
                            }
                          >
                            {isOutOfStock
                              ? "Out of stock"
                              : `${maxStock} in stock`}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        disabled={isOutOfStock || reachedMaxStock}
                        onClick={() => addItemToCart(item, chosenSlot)}
                        className={
                          "rounded-xl px-4 py-2.5 text-xs font-extrabold text-white transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 " +
                          (isOutOfStock
                            ? "bg-slate-400"
                            : reachedMaxStock
                              ? "bg-slate-600"
                              : isAdded
                                ? "bg-orange-800"
                                : "bg-orange-600 hover:bg-orange-700")
                        }
                      >
                        {isOutOfStock
                          ? "Out of Stock"
                          : reachedMaxStock
                            ? "Max in Cart"
                            : isAdded
                              ? "Added ✓"
                              : isService
                                ? "Book Slot"
                                : "Add to Cart"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <MarketplaceFooter />

      {toastMessage && !cartOpen && (
        <div className="fixed bottom-5 right-5 z-30 flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-xs font-bold text-white shadow-xl">
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="rounded-lg bg-orange-600 px-2.5 py-1 text-[11px] font-extrabold text-white hover:bg-orange-500"
          >
            View Cart ({totalCount}) →
          </button>
        </div>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-40 flex justify-end bg-slate-950/50 backdrop-blur-xs">
          <div className="morah-slide-enter flex h-full w-full max-w-md flex-col justify-between bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  Multi-Store Cart ({totalCount})
                </h2>
                <p className="text-[11px] text-slate-500">
                  Grouped automatically by vendor sub-order
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-lg border border-stone-200 px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-stone-50"
              >
                Close ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {vendorGroups.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-stone-200 p-8 text-center space-y-2">
                  <p className="text-sm font-extrabold text-slate-800">
                    Your cart is empty
                  </p>
                  <p className="text-xs text-slate-500">
                    Add products or book service slots from one or more stores.
                  </p>
                </div>
              ) : (
                vendorGroups.map((group) => (
                  <div
                    key={group.vendor?.id || group.vendor?.slug || "group"}
                    className="rounded-2xl border border-stone-200 bg-stone-50/60 p-3.5 space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-stone-200/80 pb-2">
                      <span className="text-xs font-extrabold text-slate-900">
                        {group.vendor?.storeName ?? "Vendor Store"}
                      </span>
                      <span className="text-xs font-black text-orange-700">
                        {formatNaira(group.subtotalKobo)}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {group.rows.map(({ key, entry }) => {
                        const maxStock = getMaxStockForListing(entry.listing);
                        const atStockCap =
                          maxStock !== null &&
                          getTotalInCartForListing(cart, entry.listing.id) >=
                            maxStock;

                        return (
                          <div
                            key={key}
                            className="flex items-center justify-between gap-2 rounded-xl bg-white p-2.5 border border-stone-200/70"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-extrabold text-slate-900 truncate">
                                {entry.listing.title}
                              </p>
                              {entry.bookingSlot && (
                                <p className="text-[11px] font-semibold text-orange-700">
                                  {entry.bookingSlot.label}
                                </p>
                              )}
                              <p className="text-[11px] font-bold text-slate-600">
                                {formatNaira(
                                  BigInt(entry.listing.priceKobo) *
                                    BigInt(entry.quantity),
                                )}
                              </p>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => adjustQuantity(key, -1)}
                                className="h-7 w-7 rounded-lg border border-stone-200 text-xs font-bold text-slate-700 hover:bg-stone-100"
                              >
                                −
                              </button>
                              <span className="w-5 text-center text-xs font-black">
                                {entry.quantity}
                              </span>
                              <button
                                type="button"
                                disabled={atStockCap}
                                onClick={() => adjustQuantity(key, 1)}
                                className="h-7 w-7 rounded-lg border border-stone-200 text-xs font-bold text-slate-700 hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}

              {totalCount > 0 && (
                <div className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4">
                  <p className="text-xs font-extrabold text-slate-900">
                    Buyer &amp; Delivery Details
                  </p>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-stone-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="Email for receipt"
                    className="w-full rounded-xl border border-stone-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Phone number (e.g. 08012345678)"
                    className="w-full rounded-xl border border-stone-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Street address"
                    className="w-full rounded-xl border border-stone-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={deliveryCity}
                      onChange={(e) => setDeliveryCity(e.target.value)}
                      placeholder="City"
                      className="w-full rounded-xl border border-stone-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none"
                    />
                    <select
                      value={deliveryState}
                      onChange={(e) => setDeliveryState(e.target.value)}
                      aria-label="Delivery state"
                      className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none"
                    >
                      {NIGERIA_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {checkoutError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700">
                  {checkoutError}
                </div>
              )}
            </div>

            <div className="border-t border-stone-200 bg-stone-50 px-5 py-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600">
                  Total ({totalCount} {totalCount === 1 ? "item" : "items"})
                </span>
                <span className="text-base font-black text-slate-900">
                  {formatNaira(totalAmountKobo)}
                </span>
              </div>

              <button
                type="button"
                disabled={totalCount === 0 || isCheckingOut}
                onClick={handleCheckoutSubmit}
                className="w-full rounded-xl bg-orange-600 py-3 text-xs font-extrabold text-white shadow-xs hover:bg-orange-700 transition disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isCheckingOut
                  ? "Redirecting to Paystack..."
                  : "Proceed to Paystack (" +
                    formatNaira(totalAmountKobo) +
                    ")"}
              </button>

              {supportWhatsappUrl && (
                <a
                  href={supportWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-xl border border-emerald-600/40 bg-emerald-50/70 py-2 text-center text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition"
                >
                  Need Help? Chat Morah Support on WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
