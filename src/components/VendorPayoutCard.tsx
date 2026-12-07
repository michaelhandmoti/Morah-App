"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatNairaFromKobo } from "@/lib/morah-cart";

export function VendorPayoutCard({
  vendorId,
  actorUserId,
  initialAvailableBalanceKobo,
  initialPendingEscrowKobo,
}: {
  vendorId: string;
  actorUserId: string;
  initialAvailableBalanceKobo: string;
  initialPendingEscrowKobo: string;
}) {
  const router = useRouter();
  const [availableKobo, setAvailableKobo] = useState(
    BigInt(initialAvailableBalanceKobo || "0"),
  );
  const [pendingKobo] = useState(BigInt(initialPendingEscrowKobo || "0"));
  const [amountNaira, setAmountNaira] = useState("");
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleWithdraw(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);

    const parsedNaira = Number(amountNaira);
    if (!Number.isFinite(parsedNaira) || parsedNaira <= 0) {
      setError("Enter a valid withdrawal amount in Naira.");
      return;
    }

    const requestedKobo = BigInt(Math.round(parsedNaira * 100));
    if (requestedKobo > availableKobo) {
      setError("Withdrawal amount exceeds available balance.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/vendors/${vendorId}/payouts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          actorUserId,
          amountKobo: requestedKobo.toString(),
          note: note.trim() || undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to request payout");
      }

      setAvailableKobo(BigInt(data.availableBalanceKobo));
      setAmountNaira("");
      setNote("");
      setMessage(
        `Withdrawal recorded (Ref: ${data.reference}). Available balance updated.`,
      );
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Withdrawal failed");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <div className="rounded-2xl border border-orange-200 bg-gradient-to-br from-orange-50 via-amber-50/70 to-white p-6 shadow-2xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-900">
            1. Pending Escrow
          </span>
          <span className="rounded-full bg-orange-200/70 px-2.5 py-0.5 text-[11px] font-bold text-orange-950">
            Locked
          </span>
        </div>
        <p className="text-3xl font-black text-slate-900">
          {formatNairaFromKobo(pendingKobo)}
        </p>
        <p className="text-xs text-slate-600 leading-relaxed">
          Held while orders or bookings are in progress until the buyer confirms
          completion.
        </p>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-700">
            2. Available Balance
          </span>
          <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold text-orange-800">
            Cleared
          </span>
        </div>
        <p className="text-3xl font-black text-orange-600">
          {formatNairaFromKobo(availableKobo)}
        </p>
        <p className="text-xs text-slate-600 leading-relaxed">
          Released vendor earnings ready for payout withdrawal.
        </p>
      </div>

      <form
        onSubmit={handleWithdraw}
        className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs space-y-3"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
            3. Request Payout
          </span>
          <button
            type="button"
            onClick={() => {
              const wholeNaira = availableKobo / BigInt(100);
              setAmountNaira(
                wholeNaira > BigInt(0) ? wholeNaira.toString() : "",
              );
            }}
            className="text-[11px] font-bold text-orange-600 hover:underline"
          >
            Max
          </button>
        </div>

        <input
          type="number"
          min="1"
          step="any"
          required
          value={amountNaira}
          onChange={(e) => setAmountNaira(e.target.value)}
          placeholder="Amount in Naira (₦)"
          className="w-full rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-orange-500 focus:outline-none"
        />

        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Payout note (optional)"
          className="w-full rounded-xl border border-stone-200 px-3 py-2 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none"
        />

        <button
          type="submit"
          disabled={isSubmitting || availableKobo <= BigInt(0)}
          className="w-full rounded-xl bg-orange-600 py-2.5 text-xs font-extrabold text-white shadow-2xs hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50 transition"
        >
          {isSubmitting ? "Processing Payout..." : "Withdraw Available Balance"}
        </button>

        {message && (
          <p className="rounded-xl bg-emerald-50 p-2 text-[11px] font-semibold text-emerald-800">
            {message}
          </p>
        )}

        {error && (
          <p className="rounded-xl bg-red-50 p-2 text-[11px] font-semibold text-red-700">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
