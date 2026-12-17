import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Morah — Multi-Vendor Marketplace & Service Bookings",
  description:
    "Shop verified products and book local services across Nigeria with Paystack escrow protection.",
  openGraph: {
    title: "Morah — Multi-Vendor Marketplace & Service Bookings",
    description:
      "Shop verified products and book local services across Nigeria with Paystack escrow protection.",
    images: ["/images/morah-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF9F6] font-sans text-slate-900 antialiased selection:bg-orange-200 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
