import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clearSessionCookie, setSessionCookie } from "@/lib/session";

interface CustomerAuthBody {
  mode?: "login" | "register";
  name?: string;
  fullName?: string;
  email?: string;
  phone?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CustomerAuthBody;
    const mode = body.mode === "register" ? "register" : "login";
    const email = (body.email ?? "").trim().toLowerCase();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (mode === "register") {
      const fullName = (body.fullName ?? body.name ?? "").trim();
      const phone = (body.phone ?? "").trim();

      if (!fullName) {
        return NextResponse.json(
          { error: "Please enter your full name." },
          { status: 400 },
        );
      }

      if (phone.length < 7) {
        return NextResponse.json(
          { error: "Please enter a valid phone or WhatsApp number." },
          { status: 400 },
        );
      }

      const existing = await prisma.user.findUnique({
        where: { email },
        select: { id: true },
      });

      if (existing) {
        return NextResponse.json(
          {
            error: "An account with this email already exists. Try signing in.",
          },
          { status: 409 },
        );
      }

      const user = await prisma.user.create({
        data: {
          fullName,
          email,
          phone,
        },
        select: {
          id: true,
          fullName: true,
          email: true,
          phone: true,
        },
      });

      await setSessionCookie({
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        vendorSlug: null,
      });

      return NextResponse.json({ user }, { status: 201 });
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "No account found with that email. Create an account first." },
        { status: 404 },
      );
    }

    const vendor = await prisma.vendor.findFirst({
      where: { userId: user.id },
      select: { slug: true },
    });

    const vendorSlug = vendor?.slug ?? null;

    await setSessionCookie({
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      vendorSlug,
    });

    return NextResponse.json({
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
      },
      vendorSlug,
    });
  } catch (err) {
    console.error("Customer auth error:", err);
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 500 },
    );
  }
}

export async function DELETE() {
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}
