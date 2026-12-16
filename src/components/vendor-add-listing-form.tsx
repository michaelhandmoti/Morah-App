"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export interface RelatedListingOption {
  id: string;
  title: string;
  category: string;
  priceKobo: string;
}

interface VendorAddListingFormProps {
  vendorId: string;
  vendorUserId: string;
  defaultCity?: string | null;
  availableListings?: RelatedListingOption[];
}

export function VendorAddListingForm({
  vendorId,
  vendorUserId,
  defaultCity,
  availableListings = [],
}: VendorAddListingFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [type, setType] = useState<"PRODUCT" | "SERVICE">("PRODUCT");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [priceNaira, setPriceNaira] = useState("");
  const [stock, setStock] = useState("10");
  const [durationMinutes, setDurationMinutes] = useState("60");
  const [locationLabel, setLocationLabel] = useState(defaultCity ?? "");
  const [images, setImages] = useState<string[]>([]);
  const [materials, setMaterials] = useState("");
  const [description, setDescription] = useState("");
  const [relatedListingIds, setRelatedListingIds] = useState<string[]>([]);

  async function handleGallerySelect(e: React.ChangeEvent<HTMLInputElement>) {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    setUploadingGallery(true);
    setError(null);

    try {
      const formData = new FormData();
      Array.from(fileList).forEach((file) => {
        formData.append("files", file);
      });

      const res = await fetch("/api/uploads", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to upload gallery images");
      }

      setImages((prev) => [...prev, ...(data.urls as string[])]);
      e.target.value = "";
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to upload gallery images",
      );
    } finally {
      setUploadingGallery(false);
    }
  }

  function removeImage(indexToRemove: number) {
    setImages((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  }

  function makePrimaryImage(indexToPromote: number) {
    setImages((prev) => {
      const target = prev[indexToPromote];
      if (!target) return prev;
      const rest = prev.filter((_, idx) => idx !== indexToPromote);
      return [target, ...rest];
    });
  }

  function toggleRelatedListing(id: string) {
    setRelatedListingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (images.length === 0) {
      setError("Please upload at least one product image from your gallery.");
      return;
    }

    if (!materials.trim()) {
      setError(
        "Please specify what the product is made of (materials/details).",
      );
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`/api/vendors/${vendorId}/listings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-morah-user-id": vendorUserId,
        },
        body: JSON.stringify({
          actorUserId: vendorUserId,
          type,
          title: title.trim(),
          category: category.trim(),
          priceNaira: Number(priceNaira),
          stock: type === "PRODUCT" ? Number(stock) : undefined,
          durationMinutes:
            type === "SERVICE" ? Number(durationMinutes) : undefined,
          locationLabel: locationLabel.trim(),
          images,
          materials: materials.trim(),
          description: description.trim(),
          relatedListingIds,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to publish listing");
      }

      setSuccess(`"${data.listing.title}" is now live on your store.`);
      setTitle("");
      setCategory("");
      setPriceNaira("");
      setImages([]);
      setMaterials("");
      setDescription("");
      setRelatedListingIds([]);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to publish listing",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Add New Product or Service
          </h2>
          <p className="text-xs text-slate-500">
            All required fields must be filled before publishing. Upload images
            directly from your device gallery.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => setType("PRODUCT")}
            className={`rounded-md px-3 py-1.5 transition ${
              type === "PRODUCT"
                ? "bg-orange-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Product
          </button>
          <button
            type="button"
            onClick={() => setType("SERVICE")}
            className={`rounded-md px-3 py-1.5 transition ${
              type === "SERVICE"
                ? "bg-orange-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Service
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          {success}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            Title *
          </label>
          <input
            required
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              type === "PRODUCT"
                ? "Nsukka Yellow Garri 5kg"
                : "Home Braiding Session"
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            Category *
          </label>
          <input
            required
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder={type === "PRODUCT" ? "Groceries" : "Beauty & Care"}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            Price (NGN) *
          </label>
          <input
            required
            type="number"
            min="1"
            step="any"
            value={priceNaira}
            onChange={(e) => setPriceNaira(e.target.value)}
            placeholder="6500"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
          />
        </div>

        {type === "PRODUCT" ? (
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Stock Quantity *
            </label>
            <input
              required
              type="number"
              min="1"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
        ) : (
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Duration (Minutes) *
            </label>
            <input
              required
              type="number"
              min="15"
              step="15"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            Location Label *
          </label>
          <input
            required
            type="text"
            value={locationLabel}
            onChange={(e) => setLocationLabel(e.target.value)}
            placeholder="Nsukka / Enugu"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Gallery Image Uploader */}
      <div className="space-y-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4">
        <label className="block text-xs font-semibold text-slate-800">
          Product Gallery Images (Upload From Phone / Computer Gallery) *
        </label>
        <p className="text-[11px] text-slate-500">
          Select one or more photos from your gallery (JPG, PNG, WebP, GIF, up
          to 5MB each). The first image becomes your main product photo.
        </p>

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          multiple
          onChange={handleGallerySelect}
          disabled={uploadingGallery}
          className="block w-full text-xs text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-orange-600 file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-orange-700"
        />

        {uploadingGallery && (
          <p className="text-xs font-medium text-orange-700">
            Uploading gallery images...
          </p>
        )}

        {images.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {images.map((url, idx) => (
              <div
                key={`${url}-${idx}`}
                className="overflow-hidden rounded-lg border border-slate-200 bg-white"
              >
                <img
                  src={url}
                  alt={`Gallery preview ${idx + 1}`}
                  className="h-24 w-full object-cover"
                />
                <div className="flex items-center justify-between gap-1 px-2 py-1.5 text-[11px]">
                  {idx === 0 ? (
                    <span className="font-bold text-orange-700">Cover</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => makePrimaryImage(idx)}
                      className="font-medium text-slate-600 hover:text-orange-600"
                    >
                      Set Cover
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="font-semibold text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* What It's Made Of / Materials */}
      <div>
        <label className="mb-1 block text-xs font-medium text-slate-700">
          What It&apos;s Made Of (Materials, Ingredients &amp; Build Details) *
        </label>
        <input
          required
          type="text"
          value={materials}
          onChange={(e) => setMaterials(e.target.value)}
          placeholder={
            type === "PRODUCT"
              ? "e.g. 100% sun-dried yellow cassava, zero additives, food-grade sealed bag"
              : "e.g. Salon-grade extensions, organic hair oil, sanitized tools"
          }
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
        />
      </div>

      {/* Full Description */}
      <div>
        <label className="mb-1 block text-xs font-medium text-slate-700">
          Full Description &amp; Usage Details *
        </label>
        <textarea
          required
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe how the product is made, dimensions/weight, care instructions, or what buyers can expect..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
        />
      </div>

      {/* Related Products */}
      {availableListings.length > 0 && (
        <div className="space-y-2 rounded-xl border border-slate-200 p-4">
          <label className="block text-xs font-semibold text-slate-800">
            Related Products / Listings (Optional)
          </label>
          <p className="text-[11px] text-slate-500">
            Select items that pair well with this listing so buyers see them on
            the product page.
          </p>
          <div className="grid max-h-40 gap-2 overflow-y-auto sm:grid-cols-2">
            {availableListings.map((item) => {
              const checked = relatedListingIds.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
                    checked
                      ? "border-orange-400 bg-orange-50 text-orange-950"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleRelatedListing(item.id)}
                    className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                  />
                  <span className="truncate font-medium">{item.title}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={loading || uploadingGallery}
        className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
      >
        {loading
          ? "Publishing..."
          : `Publish ${type === "PRODUCT" ? "Product" : "Service"}`}
      </button>
    </form>
  );
}
