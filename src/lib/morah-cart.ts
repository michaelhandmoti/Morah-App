export type ListingKind = "PRODUCT" | "SERVICE";

export interface CartItem {
  listingId: string;
  vendorId: string;
  vendorSlug: string;
  vendorName: string;
  title: string;
  kind: ListingKind;
  unitPriceKobo: string; // serialized BigInt string for client state
  quantity: number;
  bookingSlot?: string;
  bookingNotes?: string;
}

export function formatNairaFromKobo(
  amountKobo: bigint | number | string,
): string {
  const kobo = typeof amountKobo === "bigint" ? amountKobo : BigInt(amountKobo);
  const wholeNaira = kobo / BigInt(100);
  const remainderKobo = kobo % BigInt(100);
  const formattedWhole = wholeNaira
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  if (remainderKobo === BigInt(0)) {
    return `₦${formattedWhole}`;
  }

  const centsPadded = remainderKobo.toString().padStart(2, "0");
  return `₦${formattedWhole}.${centsPadded}`;
}

export function groupCartByVendor(items: CartItem[]) {
  const map = new Map<
    string,
    {
      vendorId: string;
      vendorSlug: string;
      vendorName: string;
      items: CartItem[];
      subtotalKobo: bigint;
    }
  >();

  for (const item of items) {
    const lineTotal = BigInt(item.unitPriceKobo) * BigInt(item.quantity);
    const current = map.get(item.vendorId);

    if (!current) {
      map.set(item.vendorId, {
        vendorId: item.vendorId,
        vendorSlug: item.vendorSlug,
        vendorName: item.vendorName,
        items: [item],
        subtotalKobo: lineTotal,
      });
    } else {
      current.items.push(item);
      current.subtotalKobo += lineTotal;
    }
  }

  return Array.from(map.values());
}
