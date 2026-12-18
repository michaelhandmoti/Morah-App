"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MorahLogo } from "@/components/MorahLogo";

export default function CustomerRegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "register",
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not create account.");
        setLoading(false);
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Network error while creating your account.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] px-4 py-12 text-slate-900">
      <div className="mx-auto max-w-md space-y-6 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="space-y-1.5">
          <Link href="/" className="inline-flex items-center">
            <MorahLogo size={36} priority />
          </Link>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Create a Customer Account
          </h1>
          <p className="text-xs text-slate-500">
            Shop verified products, book service slots, and track
            escrow-protected orders.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Chidinma Okafor"
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              WhatsApp / Phone Number
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 08012345678"
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-orange-600 py-3 text-xs font-extrabold text-white hover:bg-orange-700 transition disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Create Customer Account"}
          </button>
        </form>

        <div className="space-y-2 border-t border-stone-100 pt-4 text-center text-xs text-slate-600">
          <p>
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-orange-600 hover:underline"
            >
              Sign In
            </Link>
          </p>
          <p>
            Want to sell products or services?{" "}
            <Link
              href="/vendors/register"
              className="font-bold text-slate-900 hover:underline"
            >
              Register as a Vendor →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
