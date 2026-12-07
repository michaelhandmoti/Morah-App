import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, UserRole, ListingType } from "../src/generate/prism";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const vendorOneUser = await prisma.user.upsert({
    where: { email: "zuri.studio@morah.ng" },
    update: {},
    create: {
      email: "zuri.studio@morah.ng",
      fullName: "Zuri Adeyemi",
      phone: "+2348012345678",
      role: UserRole.VENDOR,
      vendorProfile: {
        create: {
          storeName: "Zuri Craft & Tech",
          slug: "zuri-craft-tech",
          tagline:
            "Curated accessories, desk gear & everyday essentials on Morah",
          bio: "Hand-finished leather accessories and verified tech essentials shipped nationwide.",
          city: "Lagos",
          state: "Lagos",
          isVerified: true,
          listings: {
            create: [
              {
                type: ListingType.PRODUCT,
                title: "Full-Grain Leather Sling Bag",
                slug: "full-grain-leather-sling-bag",
                description:
                  "Weather-resistant everyday sling bag with padded tech compartment.",
                category: "Fashion & Accessories",
                priceKobo: BigInt(2850000), // ₦28,500
                stock: 18,
                locationLabel: "Lekki, Lagos",
                images: [],
              },
              {
                type: ListingType.PRODUCT,
                title: "USB-C GaN 65W Fast Charger",
                slug: "usb-c-gan-65w-fast-charger",
                description:
                  "Compact dual-port fast charger for laptops, tablets, and phones.",
                category: "Electronics",
                priceKobo: BigInt(1650000), // ₦16,500
                stock: 35,
                locationLabel: "Lekki, Lagos",
                images: [],
              },
            ],
          },
        },
      },
    },
  });

  const vendorTwoUser = await prisma.user.upsert({
    where: { email: "kemi.fix@morah.ng" },
    update: {},
    create: {
      email: "kemi.fix@morah.ng",
      fullName: "Kemi Okafor",
      phone: "+2348098765432",
      role: UserRole.VENDOR,
      vendorProfile: {
        create: {
          storeName: "Kemi Studio & Care",
          slug: "kemi-studio-care",
          tagline: "Bookable brand design, photography & studio setup sessions",
          bio: "Bookable creative and setup sessions with transparent milestones and Morah escrow protection.",
          city: "Abuja",
          state: "FCT",
          isVerified: true,
          listings: {
            create: [
              {
                type: ListingType.SERVICE,
                title: "Brand Identity & Logo Sprint",
                slug: "brand-identity-logo-sprint",
                description:
                  "Includes primary mark, color palette, typography guide, and social kit.",
                category: "Creative & Design",
                priceKobo: BigInt(4500000), // ₦45,000
                durationMinutes: 120,
                locationLabel: "Remote / Abuja",
                images: [],
              },
            ],
          },
        },
      },
    },
  });

  console.log(
    "Seeded Morah vendors:",
    vendorOneUser.email,
    vendorTwoUser.email,
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
