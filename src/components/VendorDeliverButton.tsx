"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export interface VendorDeliverButtonProps {
  subOrderId: string;
  vendorId: string;
  actorUserId?: string;
  initialDeliveredAt?: string | Date | null;
}

function formatLagosDateTime(value: string | Date) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  }).format(new Date(value));
}

export default function VendorDeliverButton({
  subOrderId,
  vendorId,
  actorUserId,
  initialDeliveredAt = null,
}: VendorDeliverButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deliveredAt, setDeliveredAt] = useState<string | null>(
    initialDeliveredAt ? new Date(initialDeliveredAt).toISOString() : null,
  );

  async function handleMarkDelivered() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/sub-orders/${subOrderId}/deliver`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vendorId,
          ...(actorUserId ? { actorUserId } : {}),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Failed to mark as delivered");
        return;
      }

      const timestamp = data.deliveredAt
        ? new Date(String(data.deliveredAt)).toISOString()
        : new Date().toISOString();

      setDeliveredAt(timestamp);
      router.refresh();
    } catch {
      setError("Network error while marking delivered");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-2 space-y-1">
      <button
        type="button"
        onClick={handleMarkDelivered}
        disabled={loading || Boolean(deliveredAt)}
        className="rounded-lg bg-orange-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-orange-700 disabled:opacity-50 transition"
      >
        {loading
          ? "Marking..."
          : deliveredAt
            ? "Marked Delivered"
            : "Mark Delivered"}
      </button>

      {deliveredAt && (
        <p className="text-[11px] font-medium text-slate-600">
          Delivered: {formatLagosDateTime(deliveredAt)}
        </p>
      )}

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
