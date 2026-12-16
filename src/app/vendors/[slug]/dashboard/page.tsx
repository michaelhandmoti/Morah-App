import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { formatNairaFromKobo } from "@/lib/morah-cart";
import { EscrowStatus, OrderStatus } from "@/generate/prism";
import VendorDeliverButton from "@/components/VendorDeliverButton";
import { VendorPayoutCard } from "@/components/VendorPayoutCard";
import { VendorAddListingForm } from "@/components/vendor-add-listing-form";
import {
  ManagedListingItem,
  VendorListingManager,
} from "@/components/VendorListingManager";
import { DetailPageLoadingSkeleton } from "@/components/LoadingSkeletons";

function formatDateTime(value: Date | string) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  }).format(new Date(value));
}

function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
      <header className="sticky top-0 z-20 border-b border-stone-200/90 bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm font-semibold text-slate-700 hover:text-orange-600 transition"
            >
              ← Marketplace
            </Link>
          </div>

          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-800">
            Vendor Dashboard
          </span>
        </div>
      </header>
      {children}
    </div>
  );
}

async function VendorDashboardContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;

  const vendor = await prisma.vendor.findUnique({
    where: { slug },
    include: {
      listings: {
        orderBy: { createdAt: "desc" },
      },
      ledgerEntries: {
        orderBy: { createdAt: "desc" },
        take: 25,
      },
      subOrders: {
        orderBy: { createdAt: "desc" },
        include: {
          order: {
            select: {
              orderNumber: true,
              isPaid: true,
              deliveryAddress: true,
              deliveryCity: true,
              deliveryState: true,
            },
          },
          items: {
            include: {
              listing: {
                select: { title: true, type: true },
              },
            },
          },
        },
      },
    },
  });

  if (!vendor) {
    notFound();
  }

  const managedListings: ManagedListingItem[] = vendor.listings.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    description: item.description,
    category: item.category,
    type: String(item.type),
    priceKobo: item.priceKobo.toString(),
    stock: item.stock,
    durationMinutes: item.durationMinutes,
    locationLabel: item.locationLabel,
    isActive: item.isActive,
  }));

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <div className="flex justify-end">
        <Link
          href={`/vendors/${vendor.slug}`}
          className="text-sm font-semibold text-slate-700 hover:text-orange-600 transition"
        >
          View Public Storefront →
        </Link>
      </div>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Vendor Escrow &amp; Payout Portal
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                vendor.isVerified
                  ? "bg-emerald-100 text-emerald-900"
                  : "bg-amber-100 text-amber-900"
              }`}
            >
              {vendor.isVerified ? "Verified Vendor" : "Pending Verification"}
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900">
            {vendor.storeName}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track customer orders, funds held safely in escrow, and your
            available Naira balance.
          </p>
        </div>
        <div className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-xs text-orange-950 max-w-xs">
          <strong>How Payouts Work:</strong> Mark orders delivered when shipped
          or completed. Funds move from{" "}
          <span className="font-semibold">Pending Escrow</span> to{" "}
          <span className="font-semibold">Available Balance</span> after the
          buyer confirms delivery.
        </div>
      </section>

      <VendorPayoutCard
        vendorId={vendor.id}
        actorUserId={vendor.userId}
        initialAvailableBalanceKobo={vendor.availableBalanceKobo.toString()}
        initialPendingEscrowKobo={vendor.pendingEscrowKobo.toString()}
        initialBankName={vendor.bankName}
        initialAccountNumber={vendor.accountNumber}
        initialAccountName={vendor.accountName}
      />

      <VendorAddListingForm
        vendorId={vendor.id}
        vendorUserId={vendor.userId}
        defaultCity={vendor.city}
      />

      <VendorListingManager
        vendorId={vendor.id}
        actorUserId={vendor.userId}
        listings={managedListings}
      />

      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs space-y-4">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            Customer Sub-Orders ({vendor.subOrders.length})
          </h2>
          <p className="text-xs text-slate-500">
            Click any order number to view delivery details and buyer escrow
            confirmation.
          </p>
        </div>

        {vendor.subOrders.length === 0 ? (
          <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 p-8 text-center">
            <p className="text-sm font-semibold text-slate-700">
              No customer orders yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Orders for your listings will appear here once buyers check out.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="pb-3 pr-4">Order #</th>
                  <th className="pb-3 pr-4">Items / Schedule</th>
                  <th className="pb-3 pr-4">Subtotal</th>
                  <th className="pb-3 pr-4">Vendor Payout</th>
                  <th className="pb-3 pr-4">Order Status</th>
                  <th className="pb-3">Escrow</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {vendor.subOrders.map((sub) => {
                  const isReleased = sub.escrowStatus === EscrowStatus.RELEASED;
                  const isHeld = sub.escrowStatus === EscrowStatus.HELD;
                  const canMarkDelivered =
                    sub.order.isPaid &&
                    isHeld &&
                    sub.status !== OrderStatus.DELIVERED &&
                    sub.status !== OrderStatus.COMPLETED &&
                    sub.status !== OrderStatus.CANCELLED &&
                    sub.status !== OrderStatus.DISPUTED;

                  return (
                    <tr key={sub.id} className="align-top hover:bg-stone-50">
                      <td className="py-3.5 pr-4 font-bold">
                        <Link
                          href={`/orders/${sub.order.orderNumber}`}
                          className="text-orange-600 hover:underline"
                        >
                          {sub.order.orderNumber}
                        </Link>
                      </td>
                      <td className="py-3.5 pr-4">
                        <ul className="space-y-1 text-xs text-slate-700">
                          {sub.items.map((item) => (
                            <li key={item.id}>
                              <span className="font-semibold">
                                {item.quantity}x {item.listing.title}
                              </span>
                              {sub.bookingSlot && (
                                <span className="ml-1.5 rounded bg-orange-100 px-1.5 py-0.5 text-[11px] font-medium text-orange-900">
                                  Slot: {formatDateTime(sub.bookingSlot)}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="py-3.5 pr-4 font-medium text-slate-700">
                        {formatNairaFromKobo(sub.subtotalKobo)}
                      </td>
                      <td className="py-3.5 pr-4 font-bold text-slate-900">
                        {formatNairaFromKobo(sub.vendorPayoutKobo)}
                      </td>
                      <td className="py-3.5 pr-4 space-y-1">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            sub.status === OrderStatus.DELIVERED
                              ? "bg-emerald-100 text-emerald-900"
                              : sub.status === OrderStatus.COMPLETED
                                ? "bg-orange-100 text-orange-900"
                                : "bg-stone-100 text-slate-700"
                          }`}
                        >
                          {String(sub.status)}
                        </span>

                        {sub.deliveredAt && (
                          <p className="text-[11px] font-medium text-emerald-700">
                            Delivered: {formatDateTime(sub.deliveredAt)}
                          </p>
                        )}

                        {sub.confirmedAt && (
                          <p className="text-[11px] font-medium text-slate-600">
                            Confirmed: {formatDateTime(sub.confirmedAt)}
                          </p>
                        )}

                        {sub.releasedAt && (
                          <p className="text-[11px] font-medium text-orange-700">
                            Released: {formatDateTime(sub.releasedAt)}
                          </p>
                        )}

                        {canMarkDelivered && (
                          <VendorDeliverButton
                            subOrderId={sub.id}
                            vendorId={vendor.id}
                            actorUserId={vendor.userId}
                            initialDeliveredAt={sub.deliveredAt}
                          />
                        )}
                      </td>
                      <td className="py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            isReleased
                              ? "bg-orange-600 text-white"
                              : isHeld
                                ? "bg-orange-100 text-orange-800"
                                : "bg-stone-100 text-slate-700"
                          }`}
                        >
                          {String(sub.escrowStatus)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs space-y-4">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            Wallet Ledger History
          </h2>
          <p className="text-xs text-slate-500">
            Recent escrow and balance entries for {vendor.storeName}.
          </p>
        </div>

        {vendor.ledgerEntries.length === 0 ? (
          <p className="text-sm text-slate-500">
            No ledger entries recorded yet.
          </p>
        ) : (
          <div className="divide-y divide-stone-100">
            {vendor.ledgerEntries.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm"
              >
                <div>
                  <p className="font-bold text-slate-900">
                    {entry.description ?? String(entry.type)}
                  </p>
                  <p className="text-xs text-slate-500">
                    {String(entry.type)} · {formatDateTime(entry.createdAt)}
                  </p>
                </div>
                <span className="font-extrabold text-slate-900">
                  {formatNairaFromKobo(entry.amountKobo)}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default function VendorDashboardPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <DashboardShell>
      <Suspense fallback={<DetailPageLoadingSkeleton />}>
        <VendorDashboardContent params={params} />
      </Suspense>
    </DashboardShell>
  );
}
