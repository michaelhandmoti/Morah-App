import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { formatNairaFromKobo } from "@/lib/morah-cart";
import { buildSupportWhatsAppUrl } from "@/lib/whatsapp";

function OrdersPageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="text-xl font-black tracking-tight text-slate-900"
          >
            morah<span className="text-orange-600">.ng</span>
          </Link>
          <div className="flex items-center gap-3 text-xs font-bold">
            <Link
              href="/"
              className="rounded-full border border-stone-200 px-3.5 py-1.5 text-slate-700 hover:border-orange-300"
            >
              ← Back to Marketplace
            </Link>
            <Link
              href="/login"
              className="rounded-full bg-orange-600 px-3.5 py-1.5 text-white hover:bg-orange-700"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}

async function OrdersHistoryContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  await connection();
  const sessionUser = await getSessionUser();
  const { q } = await searchParams;
  const lookup = (q ?? "").trim();

  const orders = await prisma.order.findMany({
    where: lookup
      ? {
          OR: [
            { orderNumber: { equals: lookup, mode: "insensitive" } },
            { customerEmail: { equals: lookup, mode: "insensitive" } },
          ],
        }
      : sessionUser
        ? {
            OR: [
              { buyerId: sessionUser.id },
              {
                customerEmail: {
                  equals: sessionUser.email,
                  mode: "insensitive",
                },
              },
            ],
          }
        : { id: "__none__" },
    orderBy: { createdAt: "desc" },
    take: 25,
    select: {
      id: true,
      orderNumber: true,
      isPaid: true,
      totalAmountKobo: true,
      createdAt: true,
      subOrders: {
        select: {
          id: true,
          status: true,
          vendor: { select: { storeName: true } },
        },
      },
    },
  });

  const supportUrl = buildSupportWhatsAppUrl({
    context: "Order History & Tracking",
  });

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            {sessionUser
              ? `${sessionUser.fullName.split(" ")[0]}'s Orders`
              : "Track Your Orders"}
          </h1>
          <p className="text-xs text-slate-500">
            View payment status, vendor fulfillment progress, and escrow
            release.
          </p>
        </div>

        {supportUrl && (
          <a
            href={supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-emerald-600/40 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
          >
            Need Order Help? WhatsApp Support
          </a>
        )}
      </div>

      <form
        method="GET"
        action="/orders"
        className="flex flex-col gap-2 rounded-2xl border border-stone-200 bg-white p-4 sm:flex-row"
      >
        <input
          type="text"
          name="q"
          defaultValue={lookup}
          placeholder="Search by Order Number (e.g. MRH-...) or Checkout Email"
          className="flex-1 rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-xl bg-slate-900 px-5 py-2 text-xs font-extrabold text-white hover:bg-slate-800"
        >
          Find Orders
        </button>
      </form>

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center space-y-3">
          <p className="text-sm font-extrabold text-slate-800">
            {sessionUser || lookup
              ? "No orders found matching your account or search."
              : "Sign in or enter your order number / email above to view orders."}
          </p>
          <Link
            href="/"
            className="inline-block rounded-xl bg-orange-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-orange-700"
          >
            Browse Marketplace
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/orders/${order.orderNumber}`}
              className="block rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs transition hover:border-orange-300 hover:shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-black text-orange-600">
                    #{order.orderNumber}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {order.subOrders
                      .map((s) => `${s.vendor.storeName} (${s.status})`)
                      .join(" · ")}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      order.isPaid
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {order.isPaid ? "PAID" : "AWAITING PAYMENT"}
                  </span>
                  <span className="text-sm font-black text-slate-900">
                    {formatNairaFromKobo(order.totalAmountKobo)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

export default function OrdersHistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <OrdersPageShell>
      <Suspense
        fallback={
          <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 text-sm text-slate-500">
              Loading orders...
            </div>
          </main>
        }
      >
        <OrdersHistoryContent searchParams={searchParams} />
      </Suspense>
    </OrdersPageShell>
  );
}
