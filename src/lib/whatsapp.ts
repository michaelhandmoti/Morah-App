export function normalizeNigerianPhone(
  rawPhone?: string | null,
): string | null {
  if (!rawPhone) return null;
  const digits = rawPhone.replace(/\D/g, "");
  if (!digits) return null;

  if (digits.startsWith("234") && digits.length >= 13) {
    return digits;
  }
  if (digits.startsWith("0") && digits.length === 11) {
    return "234" + digits.slice(1);
  }
  if (digits.length === 10) {
    return "234" + digits;
  }
  return digits.length >= 10 ? digits : null;
}

export function buildListingWhatsAppUrl(params: {
  phone?: string | null;
  storeName: string;
  listingTitle: string;
  listingUrl: string;
  priceLabel: string;
}): string | null {
  const normalized = normalizeNigerianPhone(params.phone);
  if (!normalized) return null;

  const message = [
    `Hello ${params.storeName},`,
    `I'm interested in "${params.listingTitle}" (${params.priceLabel}) on morah.ng.`,
    `Listing link: ${params.listingUrl}`,
    `Is it available for checkout?`,
  ].join("\n");

  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function buildSupportWhatsAppUrl(params?: {
  orderNumber?: string;
  context?: string;
}): string | null {
  const normalized = normalizeNigerianPhone(
    process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP,
  );
  if (!normalized) return null;

  const lines = [
    "Hello Morah.ng Support,",
    params?.orderNumber
      ? `I need help with order #${params.orderNumber}.`
      : "I have a question about shopping on morah.ng.",
    params?.context ? `Context: ${params.context}` : null,
  ].filter(Boolean);

  return `https://wa.me/${normalized}?text=${encodeURIComponent(lines.join("\n"))}`;
}
