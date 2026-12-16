import Link from "next/link";
import { MorahLogo } from "@/components/MorahLogo";
import { buildSupportWhatsAppUrl } from "@/lib/whatsapp";

export function MarketplaceFooter() {
  const supportUrl = buildSupportWhatsAppUrl({
    context: "Morah Marketplace General Inquiry",
  });

  return (
    <footer className="mt-16 border-t border-stone-200 bg-white text-slate-700">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <Link href="/" className="inline-flex items-center shrink-0">
              <MorahLogo size={90} />
            </Link>
            <p className="max-w-md text-xs leading-relaxed text-slate-500">
              Nigeria&apos;s multi-vendor marketplace for trusted physical goods
              and bookable local services. Shop across multiple stores in a
              single escrow-protected Naira checkout.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold text-slate-600">
              <span className="rounded-full bg-stone-100 px-3 py-1">
                Escrow Protected
              </span>
              <span className="rounded-full bg-stone-100 px-3 py-1">
                Paystack Verified
              </span>
              <span className="rounded-full bg-stone-100 px-3 py-1">
                Split Vendor Sub-Orders
              </span>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-extrabold uppercase tracking-wider text-slate-900">
              Shop &amp; Track
            </p>
            <ul className="space-y-2 font-medium text-slate-600">
              <li>
                <Link href="/#catalog" className="hover:text-orange-600">
                  Browse All Listings
                </Link>
              </li>
              <li>
                <Link href="/#stores" className="hover:text-orange-600">
                  Verified Vendor Stores
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-orange-600">
                  Track My Orders
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-orange-600">
                  Create Customer Account
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-extrabold uppercase tracking-wider text-slate-900">
              Sell &amp; Support
            </p>
            <ul className="space-y-2 font-medium text-slate-600">
              <li>
                <Link
                  href="/vendors/register"
                  className="hover:text-orange-600"
                >
                  Open a Vendor Store
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-orange-600">
                  Vendor &amp; Buyer Sign In
                </Link>
              </li>
              {supportUrl && (
                <li>
                  <a
                    href={supportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:underline"
                  >
                    Chat Support on WhatsApp →
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-stone-100 pt-6 text-[11px] text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Morah Marketplace Nigeria. All rights
            reserved.
          </p>
          <p>Payments secured in NGN via Paystack Escrow.</p>
        </div>
      </div>
    </footer>
  );
}
