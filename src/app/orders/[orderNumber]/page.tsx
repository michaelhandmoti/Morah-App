import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatNairaFromKobo } from "@/lib/morah-cart";
import {
  markOrderPaidFromPaystack,
  verifyPaystackTransaction,
} from "@/lib/morah-payments";
import { buildSupportWhatsAppUrl } from "@/lib/whatsapp";
import {
  BuyerSubOrderCard,
  SerializedSubOrder,
} from "@/components/BuyerSubOrderCard";

function OrderDetailShell({
  orderNumber,
  children,
}: {
  orderNumber?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#FAF9F6] text-slate-900">
      <header className="sticky top-0 z-20 border-b border-stone-200/90 bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm font-semibold text-slate-700 hover:text-orange-600 transition"
            >
              ← Marketplace
            </Link>
            <Link
              href="/orders"
              className="text-xs font-bold text-slate-500 hover:text-orange-600 transition"
            >
              My Orders
            </Link>
          </div>
          {orderNumber && (
            <span className="text-xs font-mono font-semibold text-slate-500">
              {orderNumber}
            </span>
          )}
        </div>
      </header>
      {children}
    </main>
  );
}

async function OrderDetailContent({
  params,
  searchParams,
}: {
  params: Promise<{ orderNumber: string }>;
  searchParams: Promise<{ reference?: string; trxref?: string }>;
}) {
  await connection();
  const { orderNumber } = await params;
  const resolvedSearch = await searchParams;
  const paystackRefParam = resolvedSearch.reference ?? resolvedSearch.trxref;

  const existingOrder = await prisma.order.findUnique({
    where: { orderNumber },
    select: { isPaid: true },
  });

  if (!existingOrder) {
    notFound();
  }

  if (!existingOrder.isPaid && paystackRefParam) {
    try {
      const verified = await verifyPaystackTransaction(paystackRefParam);
      if (verified) {
        await markOrderPaidFromPaystack({
          reference: verified.reference || paystackRefParam,
          amountKobo: Number(verified.amount),
          currency: verified.currency,
          paidAt: verified.paid_at ? new Date(verified.paid_at) : new Date(),
        });
      }
    } catch (err) {
      console.error("Paystack redirect verification failed:", err);
    }
  }

  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: {
      subOrders: {
        orderBy: { createdAt: "asc" },
        include: {
          vendor: {
            select: {
              storeName: true,
              slug: true,
            },
          },
          items: true,
          disputes: {
            where: { isResolved: false },
            select: { id: true },
          },
        },
      },
    },
  });

  if (!order) {
    notFound();
  }

  const supportWhatsappUrl = buildSupportWhatsAppUrl({
    orderNumber: order.orderNumber,
    context: order.isPaid ? "Paid Order Support" : "Payment & Checkout Help",
  });

  const serializedSubOrders: SerializedSubOrder[] = order.subOrders.map(
    (sub) => ({
      id: sub.id,
      vendorName: sub.vendor.storeName,
      vendorSlug: sub.vendor.slug,
      status: String(sub.status),
      escrowStatus: String(sub.escrowStatus),
      subtotalKobo: sub.subtotalKobo.toString(),
      deliveryFeeKobo: sub.deliveryFeeKobo.toString(),
      platformFeeKobo: sub.platformFeeKobo.toString(),
      vendorPayoutKobo: sub.vendorPayoutKobo.toString(),
      bookingSlot: sub.bookingSlot ? sub.bookingSlot.toISOString() : null,
      bookingNotes: sub.bookingNotes,
      deliveredAt: sub.deliveredAt ? sub.deliveredAt.toISOString() : null,
      confirmedAt: sub.confirmedAt ? sub.confirmedAt.toISOString() : null,
      releasedAt: sub.releasedAt ? sub.releasedAt.toISOString() : null,
      hasOpenDispute: sub.disputes.length > 0,
      items: sub.items.map((item) => ({
        id: item.id,
        titleSnapshot: item.titleSnapshot,
        unitPriceKobo: item.unitPriceKobo.toString(),
        quantity: item.quantity,
        fulfillment: String(item.fulfillment),
      })),
    }),
  );

  return (
    <OrderDetailShell orderNumber={order.orderNumber}>
      <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
        <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-2xl font-black tracking-tight text-slate-900">
                Order {order.orderNumber}
              </h1>
              <p className="text-xs text-slate-500">
                Paystack Ref: {order.paystackRef}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3.5 py-1 text-xs font-bold ${
                  order.isPaid
                    ? "bg-orange-600 text-white"
                    : "bg-orange-100 text-orange-800"
                }`}
              >
                {order.isPaid ? "PAID · ESCROW PROTECTED" : "AWAITING PAYMENT"}
              </span>

              {supportWhatsappUrl && (
                <a
                  href={supportWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-emerald-600/40 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition"
                >
                  Need Help? WhatsApp Support
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-stone-100 pt-4 text-sm sm:grid-cols-3">
            <div>
              <p className="text-xs text-slate-500">Total Amount</p>
              <p className="font-black text-slate-900">
                {formatNairaFromKobo(order.totalAmountKobo)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Customer Email</p>
              <p className="font-medium text-slate-800">
                {order.customerEmail}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Delivery Location</p>
              <p className="font-medium text-slate-800">
                {[
                  order.deliveryAddress,
                  order.deliveryCity,
                  order.deliveryState,
                ]
                  .filter(Boolean)
                  .join(", ") || "Service / Digital"}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900">
            Vendor Sub-Orders ({serializedSubOrders.length})
          </h2>

          {serializedSubOrders.map((sub) => (
            <BuyerSubOrderCard
              key={sub.id}
              subOrder={sub}
              buyerId={order.buyerId}
              isOrderPaid={order.isPaid}
            />
          ))}
        </section>
      </div>
    </OrderDetailShell>
  );
}

export default function OrderDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ orderNumber: string }>;
  searchParams: Promise<{ reference?: string; trxref?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <OrderDetailShell>
          <div className="mx-auto max-w-4xl px-4 py-8">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 text-sm text-slate-500">
              Loading order details...
            </div>
          </div>
        </OrderDetailShell>
      }
    >
      <OrderDetailContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
