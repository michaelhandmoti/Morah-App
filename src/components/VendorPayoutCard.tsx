"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatNairaFromKobo } from "@/lib/morah-cart";

interface BankOption {
  name: string;
  code: string;
}

export function VendorPayoutCard({
  vendorId,
  actorUserId,
  initialAvailableBalanceKobo,
  initialPendingEscrowKobo,
  initialBankName,
  initialAccountNumber,
  initialAccountName,
}: {
  vendorId: string;
  actorUserId: string;
  initialAvailableBalanceKobo: string;
  initialPendingEscrowKobo: string;
  initialBankName?: string | null;
  initialAccountNumber?: string | null;
  initialAccountName?: string | null;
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

  const [bankPanelOpen, setBankPanelOpen] = useState(false);
  const [banks, setBanks] = useState<BankOption[]>([]);
  const [loadingBanks, setLoadingBanks] = useState(false);
  const [selectedBankCode, setSelectedBankCode] = useState("");
  const [accountNumber, setAccountNumber] = useState(
    initialAccountNumber ?? "",
  );
  const [savingBank, setSavingBank] = useState(false);
  const [bankFeedback, setBankFeedback] = useState<string | null>(null);
  const [bankError, setBankError] = useState<string | null>(null);
  const [linkedBank, setLinkedBank] = useState({
    bankName: initialBankName ?? "",
    accountNumber: initialAccountNumber ?? "",
    accountName: initialAccountName ?? "",
  });

  async function openBankSetup() {
    const nextOpen = !bankPanelOpen;
    setBankPanelOpen(nextOpen);
    setBankError(null);
    setBankFeedback(null);

    if (nextOpen && banks.length === 0) {
      setLoadingBanks(true);
      try {
        const res = await fetch("/api/vendors/payout-setup");
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Unable to load Nigerian banks");
        }
        const rawList: BankOption[] = Array.isArray(data.banks)
          ? data.banks
          : [];
        const uniqueByCode = new Map<string, BankOption>();
        for (const bank of rawList) {
          if (bank?.code && !uniqueByCode.has(bank.code)) {
            uniqueByCode.set(bank.code, bank);
          }
        }
        const list = Array.from(uniqueByCode.values());
        setBanks(list);
        if (data.vendor?.bankCode && uniqueByCode.has(data.vendor.bankCode)) {
          setSelectedBankCode(data.vendor.bankCode);
        } else if (list.length > 0) {
          setSelectedBankCode(list[0].code);
        }
      } catch (err) {
        setBankError(
          err instanceof Error ? err.message : "Could not load bank list",
        );
      } finally {
        setLoadingBanks(false);
      }
    }
  }

  async function handleSaveBankAccount(e: React.FormEvent) {
    e.preventDefault();
    setBankError(null);
    setBankFeedback(null);
    setSavingBank(true);

    try {
      const res = await fetch("/api/vendors/payout-setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bankCode: selectedBankCode,
          accountNumber: accountNumber.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not verify bank account");
      }

      setLinkedBank({
        bankName: data.vendor.bankName ?? "",
        accountNumber: data.vendor.accountNumber ?? "",
        accountName: data.vendor.accountName ?? "",
      });
      setBankFeedback(
        `Verified & linked ${data.vendor.accountName} (${data.vendor.bankName})`,
      );
      router.refresh();
    } catch (err) {
      setBankError(
        err instanceof Error ? err.message : "Bank account setup failed",
      );
    } finally {
      setSavingBank(false);
    }
  }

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
    <section className="space-y-4">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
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
            Held while orders or bookings are in progress until the buyer
            confirms completion.
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-700">
              2. Available Balance
            </span>
            <button
              type="button"
              onClick={openBankSetup}
              className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold text-orange-800 hover:bg-orange-200 transition"
            >
              {bankPanelOpen ? "Hide Bank" : "Bank Setup"}
            </button>
          </div>
          <p className="text-3xl font-black text-orange-600">
            {formatNairaFromKobo(availableKobo)}
          </p>
          <p className="text-xs text-slate-600 leading-relaxed">
            {linkedBank.accountName
              ? `Payouts to ${linkedBank.accountName} (${linkedBank.bankName} · ••••${linkedBank.accountNumber.slice(-4)})`
              : "Link your Nigerian bank account for payout settlements."}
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
            {isSubmitting
              ? "Processing Payout..."
              : "Withdraw Available Balance"}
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
      </div>

      {bankPanelOpen && (
        <form
          onSubmit={handleSaveBankAccount}
          className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                Nigerian Bank Account Verification
              </h3>
              <p className="text-xs text-slate-500">
                Select your bank and enter your 10-digit NUBAN account number to
                verify account ownership.
              </p>
            </div>
            {linkedBank.accountName && (
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
                {linkedBank.accountName}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-700">
                Bank
              </label>
              <select
                disabled={loadingBanks || banks.length === 0}
                value={selectedBankCode}
                onChange={(e) => setSelectedBankCode(e.target.value)}
                className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-orange-500 focus:outline-none"
              >
                {loadingBanks ? (
                  <option value="">Loading Nigerian banks...</option>
                ) : (
                  banks.map((bank, idx) => (
                    <option
                      key={`${bank.code}-${bank.name}-${idx}`}
                      value={bank.code}
                    >
                      {bank.name}
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-700">
                10-Digit Account Number
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={10}
                required
                value={accountNumber}
                onChange={(e) =>
                  setAccountNumber(e.target.value.replace(/\D/g, ""))
                }
                placeholder="0123456789"
                className="w-full rounded-xl border border-stone-200 px-3 py-2 text-xs font-mono font-semibold text-slate-900 focus:border-orange-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="submit"
              disabled={
                savingBank || loadingBanks || accountNumber.length !== 10
              }
              className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-extrabold text-white hover:bg-slate-800 disabled:opacity-50 transition"
            >
              {savingBank
                ? "Verifying Account..."
                : "Verify & Save Bank Account"}
            </button>
          </div>

          {bankFeedback && (
            <p className="rounded-xl bg-emerald-50 p-2.5 text-xs font-semibold text-emerald-800">
              {bankFeedback}
            </p>
          )}

          {bankError && (
            <p className="rounded-xl bg-red-50 p-2.5 text-xs font-semibold text-red-700">
              {bankError}
            </p>
          )}
        </form>
      )}
    </section>
  );
}
