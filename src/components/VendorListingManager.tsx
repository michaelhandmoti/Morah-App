"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatNairaFromKobo } from "@/lib/morah-cart";

export interface ManagedListingItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  type: string;
  priceKobo: string;
  stock: number | null;
  durationMinutes: number | null;
  locationLabel: string | null;
  isActive: boolean;
}

export function VendorListingManager({
  vendorId,
  actorUserId,
  listings: initialListings,
}: {
  vendorId: string;
  actorUserId: string;
  listings: ManagedListingItem[];
}) {
  const router = useRouter();
  const [listings, setListings] =
    useState<ManagedListingItem[]>(initialListings);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [editTitle, setEditTitle] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editPriceNaira, setEditPriceNaira] = useState("");
  const [editStock, setEditStock] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [editDescription, setEditDescription] = useState("");

  function startEditing(item: ManagedListingItem) {
    setError(null);
    setFeedback(null);
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditCategory(item.category);
    const naira = (Number(BigInt(item.priceKobo)) / 100).toFixed(2);
    setEditPriceNaira(naira);
    setEditStock(item.stock === null ? "" : String(item.stock));
    setEditLocation(item.locationLabel ?? "");
    setEditDescription(item.description);
  }

  async function handleSaveEdit(e: React.FormEvent, item: ManagedListingItem) {
    e.preventDefault();
    setError(null);
    setFeedback(null);
    setBusyId(item.id);

    try {
      const payload: Record<string, unknown> = {
        actorUserId,
        title: editTitle.trim(),
        category: editCategory.trim(),
        priceNaira: editPriceNaira.trim(),
        locationLabel: editLocation.trim() || null,
        description: editDescription.trim(),
      };

      if (item.type === "PRODUCT") {
        payload.stock = Number(editStock);
      }

      const res = await fetch(`/api/vendors/${vendorId}/listings/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update listing");
      }

      setListings((prev) =>
        prev.map((row) =>
          row.id === item.id
            ? {
                ...row,
                title: data.listing.title,
                category: data.listing.category,
                priceKobo: data.listing.priceKobo,
                stock: data.listing.stock,
                locationLabel: data.listing.locationLabel,
                description: data.listing.description,
                isActive: data.listing.isActive,
              }
            : row,
        ),
      );
      setEditingId(null);
      setFeedback(`Updated "${data.listing.title}".`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save changes");
    } finally {
      setBusyId(null);
    }
  }

  async function handleToggleActive(item: ManagedListingItem) {
    setError(null);
    setFeedback(null);
    setBusyId(item.id);

    try {
      const nextActive = !item.isActive;
      const res = await fetch(`/api/vendors/${vendorId}/listings/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          actorUserId,
          isActive: nextActive,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update listing status");
      }

      setListings((prev) =>
        prev.map((row) =>
          row.id === item.id
            ? { ...row, isActive: data.listing.isActive }
            : row,
        ),
      );
      setFeedback(
        nextActive
          ? `"${item.title}" is now active on the storefront.`
          : `"${item.title}" is now paused (hidden from buyers).`,
      );
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Status update failed");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteListing(item: ManagedListingItem) {
    setError(null);
    setFeedback(null);
    setBusyId(item.id);

    try {
      const res = await fetch(`/api/vendors/${vendorId}/listings/${item.id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to remove listing");
      }

      if (data.deleted) {
        setListings((prev) => prev.filter((row) => row.id !== item.id));
        setFeedback(`Deleted "${item.title}".`);
      } else {
        setListings((prev) =>
          prev.map((row) =>
            row.id === item.id ? { ...row, isActive: false } : row,
          ),
        );
        setFeedback(
          data.message ||
            `"${item.title}" has order history and was deactivated.`,
        );
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to remove listing");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            Manage Uploaded Listings ({listings.length})
          </h2>
          <p className="text-xs text-slate-500">
            Edit prices, restock products, pause visibility, or remove listings
            after uploading.
          </p>
        </div>
      </div>

      {feedback && (
        <p className="rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
          {feedback}
        </p>
      )}

      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}

      {listings.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 p-8 text-center text-sm text-slate-500">
          No listings uploaded yet. Use the form above to publish your first
          product or service.
        </div>
      ) : (
        <div className="divide-y divide-stone-100">
          {listings.map((item) => {
            const isEditing = editingId === item.id;
            const isBusy = busyId === item.id;

            return (
              <div key={item.id} className="py-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/listings/${item.slug}`}
                        className="text-sm font-extrabold text-slate-900 hover:text-orange-600 transition"
                      >
                        {item.title}
                      </Link>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          item.isActive
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-stone-200 text-slate-700"
                        }`}
                      >
                        {item.isActive ? "Active" : "Paused"}
                      </span>
                      <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-semibold text-orange-800">
                        {item.type} · {item.category}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600">
                      <strong className="text-slate-900">
                        {formatNairaFromKobo(item.priceKobo)}
                      </strong>
                      {item.type === "PRODUCT" && (
                        <span> · Stock: {item.stock ?? 0}</span>
                      )}
                      {item.type === "SERVICE" && item.durationMinutes && (
                        <span> · {item.durationMinutes} mins</span>
                      )}
                      {item.locationLabel && (
                        <span> · {item.locationLabel}</span>
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        isEditing ? setEditingId(null) : startEditing(item)
                      }
                      className="rounded-xl border border-stone-200 bg-white px-3 py-1.5 font-bold text-slate-800 hover:bg-stone-50 disabled:opacity-50 transition"
                    >
                      {isEditing ? "Cancel" : "Edit"}
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleToggleActive(item)}
                      className="rounded-xl border border-orange-200 bg-orange-50 px-3 py-1.5 font-bold text-orange-800 hover:bg-orange-100 disabled:opacity-50 transition"
                    >
                      {item.isActive ? "Pause" : "Activate"}
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDeleteListing(item)}
                      className="rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 font-bold text-red-700 hover:bg-red-100 disabled:opacity-50 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {isEditing && (
                  <form
                    onSubmit={(e) => handleSaveEdit(e, item)}
                    className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 space-y-3"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="space-y-1 sm:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-700">
                          Title
                        </label>
                        <input
                          type="text"
                          required
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[11px] font-bold text-slate-700">
                          Price (₦)
                        </label>
                        <input
                          type="text"
                          required
                          value={editPriceNaira}
                          onChange={(e) => setEditPriceNaira(e.target.value)}
                          className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
                        />
                      </div>

                      {item.type === "PRODUCT" ? (
                        <div className="space-y-1">
                          <label className="block text-[11px] font-bold text-slate-700">
                            Stock Quantity
                          </label>
                          <input
                            type="number"
                            min="0"
                            step="1"
                            required
                            value={editStock}
                            onChange={(e) => setEditStock(e.target.value)}
                            className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
                          />
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <label className="block text-[11px] font-bold text-slate-700">
                            Category
                          </label>
                          <input
                            type="text"
                            required
                            value={editCategory}
                            onChange={(e) => setEditCategory(e.target.value)}
                            className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
                          />
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {item.type === "PRODUCT" && (
                        <div className="space-y-1">
                          <label className="block text-[11px] font-bold text-slate-700">
                            Category
                          </label>
                          <input
                            type="text"
                            required
                            value={editCategory}
                            onChange={(e) => setEditCategory(e.target.value)}
                            className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
                          />
                        </div>
                      )}

                      <div className="space-y-1">
                        <label className="block text-[11px] font-bold text-slate-700">
                          Location / Area
                        </label>
                        <input
                          type="text"
                          value={editLocation}
                          onChange={(e) => setEditLocation(e.target.value)}
                          placeholder="e.g. Nsukka, Enugu"
                          className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-700">
                        Description
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-slate-900"
                      />
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isBusy}
                        className="rounded-xl bg-orange-600 px-4 py-1.5 text-xs font-extrabold text-white hover:bg-orange-700 disabled:opacity-50"
                      >
                        {isBusy ? "Saving..." : "Save Changes"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
