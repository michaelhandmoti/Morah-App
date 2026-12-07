"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatNairaFromKobo } from "@/lib/morah-cart";

export interface SerializedSubOrder {
  id: string;
  vendorName: string;
  vendorSlug: string;
  status: string;
  escrowStatus: string;
  subtotalKobo: string;
  deliveryFeeKobo: string;
  platformFeeKobo: string;
  vendorPayoutKobo: string;
  bookingSlot: string | null;
  bookingNotes: string | null;
  deliveredAt: string | null;
  confirmedAt: string | null;
  releasedAt: string | null;
  hasOpenDispute: boolean;
  items: Array<{
    id: string;
    titleSnapshot: string;
    unitPriceKobo: string;
    quantity: number;
    fulfillment: string;
  }>;
}

const DISPUTE_REASONS = [
  "Item not delivered or slot missed",
  "Item damaged, defective, or incomplete",
  "Different from listing description",
  "Other issue",
] as const;

function formatLagosDateTime(value: string | Date) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  }).format(new Date(value));
}

export function BuyerSubOrderCard({
  subOrder,
  buyerId,
  isOrderPaid,
}: {
  subOrder: SerializedSubOrder;
  buyerId: string;
  isOrderPaid: boolean;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(subOrder.status);
  const [escrowStatus, setEscrowStatus] = useState(subOrder.escrowStatus);
  const [deliveredAt] = useState(subOrder.deliveredAt);
  const [confirmedAt, setConfirmedAt] = useState(subOrder.confirmedAt);
  const [releasedAt, setReleasedAt] = useState(subOrder.releasedAt);
  const [hasOpenDispute, setHasOpenDispute] = useState(subOrder.hasOpenDispute);
  const [isReleasing, setIsReleasing] = useState(false);

  const [disputeOpen, setDisputeOpen] = useState(false);
  const [disputeReason, setDisputeReason] = useState<string>(
    DISPUTE_REASONS[0],
  );
  const [disputeDetails, setDisputeDetails] = useState("");
  const [isSubmittingDispute, setIsSubmittingDispute] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [disputeSuccess, setDisputeSuccess] = useState<string | null>(null);

  const canRelease = isOrderPaid && escrowStatus === "HELD" && !hasOpenDispute;

  const canDispute =
    isOrderPaid &&
    !hasOpenDispute &&
    escrowStatus !== "RELEASED" &&
    escrowStatus !== "REFUNDED";

  const isVendorDelivered = status === "DELIVERED" && escrowStatus === "HELD";

  async function handleReleaseEscrow() {
    setError(null);
    setDisputeSuccess(null);
    setIsReleasing(true);

    try {
      const response = await fetch(`/api/sub-orders/${subOrder.id}/release`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ buyerId }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to release escrow");
      }

      const nowIso = new Date().toISOString();
      setStatus(data.status);
      setEscrowStatus(data.escrowStatus);
      setConfirmedAt(data.confirmedAt ?? data.releasedAt ?? nowIso);
      setReleasedAt(data.releasedAt ?? nowIso);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Escrow release failed");
    } finally {
      setIsReleasing(false);
    }
  }

  async function handleOpenDispute(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setDisputeSuccess(null);
    setIsSubmittingDispute(true);

    try {
      const response = await fetch(`/api/sub-orders/${subOrder.id}/dispute`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyerId,
          reason: disputeReason,
          details: disputeDetails,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to open dispute");
      }

      setStatus(data.status);
      setEscrowStatus(data.escrowStatus);
      setHasOpenDispute(true);
      setDisputeOpen(false);
      setDisputeDetails("");
      setDisputeSuccess(
        "Dispute opened. Escrow release is frozen while under review.",
      );
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to open dispute");
    } finally {
      setIsSubmittingDispute(false);
    }
  }

  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
        <div>
          <p className="text-xs text-slate-500">Vendor</p>
          <Link
            href={`/vendors/${subOrder.vendorSlug}`}
            className="text-base font-extrabold text-orange-700 hover:underline"
          >
            {subOrder.vendorName}
          </Link>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold">
          <span
            className={`rounded-full px-3 py-1 ${
              isVendorDelivered
                ? "bg-emerald-100 font-bold text-emerald-900"
                : status === "DISPUTED"
                  ? "bg-red-100 font-bold text-red-900"
                  : "bg-stone-100 text-slate-800"
            }`}
          >
            Order: {status}
          </span>
          <span
            className={`rounded-full px-3 py-1 font-bold ${
              escrowStatus === "RELEASED"
                ? "bg-orange-600 text-white"
                : escrowStatus === "DISPUTED"
                  ? "bg-red-100 text-red-800"
                  : escrowStatus === "REFUNDED"
                    ? "bg-slate-200 text-slate-800"
                    : "bg-orange-100 text-orange-800"
            }`}
          >
            Escrow: {escrowStatus}
          </span>
        </div>
      </div>

      {isVendorDelivered && !hasOpenDispute && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-950">
          <strong>
            Vendor marked this order as delivered
            {deliveredAt ? ` on ${formatLagosDateTime(deliveredAt)}` : ""}.
          </strong>{" "}
          Once you have received and inspected your item or service, click{" "}
          <span className="font-semibold">
            Confirm Delivery &amp; Release Escrow
          </span>{" "}
          below to pay the vendor.
        </div>
      )}

      {hasOpenDispute && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-900">
          <strong>Dispute Active:</strong> Escrow funds for this sub-order are
          frozen until the dispute is resolved.
        </div>
      )}

      <ul className="divide-y divide-stone-100 text-sm">
        {subOrder.items.map((item) => (
          <li key={item.id} className="flex items-center justify-between py-2">
            <div>
              <p className="font-semibold text-slate-900">
                {item.titleSnapshot} × {item.quantity}
              </p>
              <p className="text-xs text-slate-500">
                Fulfillment: {item.fulfillment}
              </p>
            </div>
            <span className="font-bold text-slate-900">
              {formatNairaFromKobo(
                BigInt(item.unitPriceKobo) * BigInt(item.quantity),
              )}
            </span>
          </li>
        ))}
      </ul>

      {(subOrder.bookingSlot || subOrder.bookingNotes) && (
        <div className="rounded-xl border border-orange-200/70 bg-orange-50/60 p-3 text-xs text-slate-700 space-y-1">
          {subOrder.bookingSlot && (
            <p>
              <span className="font-semibold">Booking Slot:</span>{" "}
              {formatLagosDateTime(subOrder.bookingSlot)}
            </p>
          )}
          {subOrder.bookingNotes && (
            <p>
              <span className="font-semibold">Notes:</span>{" "}
              {subOrder.bookingNotes}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-3">
        <div className="text-xs text-slate-600 space-y-1">
          <p>
            Subtotal:{" "}
            <strong className="text-slate-900">
              {formatNairaFromKobo(subOrder.subtotalKobo)}
            </strong>
          </p>
          {deliveredAt && (
            <p className="text-emerald-700 font-medium">
              Vendor delivered: {formatLagosDateTime(deliveredAt)}
            </p>
          )}
          {confirmedAt && (
            <p className="text-slate-700 font-medium">
              Buyer confirmed: {formatLagosDateTime(confirmedAt)}
            </p>
          )}
          {releasedAt && (
            <p className="font-semibold text-orange-700">
              Escrow released: {formatLagosDateTime(releasedAt)}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {canDispute && (
            <button
              type="button"
              onClick={() => {
                setError(null);
                setDisputeOpen((prev) => !prev);
              }}
              className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-extrabold text-red-700 hover:bg-red-100 transition"
            >
              {disputeOpen ? "Cancel Dispute" : "Open Dispute"}
            </button>
          )}

          {canRelease && (
            <button
              type="button"
              onClick={handleReleaseEscrow}
              disabled={isReleasing}
              className="rounded-xl bg-orange-600 px-4 py-2 text-xs font-extrabold text-white shadow-2xs hover:bg-orange-700 disabled:opacity-50 transition"
            >
              {isReleasing
                ? "Releasing Funds..."
                : "Confirm Delivery & Release Escrow"}
            </button>
          )}
        </div>
      </div>

      {disputeOpen && canDispute && (
        <form
          onSubmit={handleOpenDispute}
          className="rounded-2xl border border-red-200 bg-red-50/40 p-4 space-y-3"
        >
          <p className="text-xs font-extrabold text-slate-900">
            Raise a Dispute for {subOrder.vendorName}
          </p>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-700">
              Reason
            </label>
            <select
              value={disputeReason}
              onChange={(e) => setDisputeReason(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-red-400 focus:outline-none"
            >
              {DISPUTE_REASONS.map((reason) => (
                <option key={reason} value={reason}>
                  {reason}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-700">
              Details
            </label>
            <textarea
              required
              rows={3}
              value={disputeDetails}
              onChange={(e) => setDisputeDetails(e.target.value)}
              placeholder="Describe what happened with your item or service slot..."
              className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-red-400 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setDisputeOpen(false)}
              className="rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-stone-50"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={isSubmittingDispute}
              className="rounded-xl bg-red-600 px-4 py-1.5 text-xs font-extrabold text-white hover:bg-red-700 disabled:opacity-50 transition"
            >
              {isSubmittingDispute ? "Submitting..." : "Submit Dispute"}
            </button>
          </div>
        </form>
      )}

      {disputeSuccess && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-xs font-semibold text-amber-900">
          {disputeSuccess}
        </p>
      )}

      {error && (
        <p className="rounded-xl bg-red-50 p-2.5 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}
    </article>
  );
}
