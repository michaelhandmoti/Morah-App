import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import {
  createPaystackTransferRecipient,
  listNigerianBanks,
  resolveBankAccount,
} from "@/lib/morah-payments";

export async function GET() {
  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const vendor = await prisma.vendor.findUnique({
      where: { userId: sessionUser.id },
      select: {
        id: true,
        storeName: true,
        bankName: true,
        bankCode: true,
        accountNumber: true,
        accountName: true,
        paystackRecipient: true,
      },
    });

    if (!vendor) {
      return NextResponse.json(
        { error: "Vendor profile not found" },
        { status: 404 },
      );
    }

    const banks = await listNigerianBanks();

    return NextResponse.json({ vendor, banks }, { status: 200 });
  } catch (error) {
    console.error("Payout setup GET error:", error);
    return NextResponse.json(
      { error: "Unable to load banks or payout profile" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await req.json()) as {
      bankCode?: string;
      accountNumber?: string;
    };

    const bankCode = body.bankCode?.trim();
    const accountNumber = body.accountNumber?.trim();

    if (!bankCode || !accountNumber || !/^\d{10}$/.test(accountNumber)) {
      return NextResponse.json(
        {
          error:
            "A valid 10-digit Nigerian accountNumber and bankCode are required",
        },
        { status: 400 },
      );
    }

    const vendor = await prisma.vendor.findUnique({
      where: { userId: sessionUser.id },
      select: {
        id: true,
        storeName: true,
      },
    });

    if (!vendor) {
      return NextResponse.json(
        { error: "Vendor profile not found" },
        { status: 404 },
      );
    }

    const banks = await listNigerianBanks();
    const matchedBank = banks.find((b) => b.code === bankCode);
    if (!matchedBank) {
      return NextResponse.json(
        { error: "Selected bank code is not active" },
        { status: 400 },
      );
    }

    const resolved = await resolveBankAccount({
      accountNumber,
      bankCode,
    });

    const recipientCode = await createPaystackTransferRecipient({
      name: `${vendor.storeName} - ${resolved.accountName}`,
      accountNumber: resolved.accountNumber,
      bankCode,
    });

    const updatedVendor = await prisma.vendor.update({
      where: { id: vendor.id },
      data: {
        bankName: matchedBank.name,
        bankCode,
        accountNumber: resolved.accountNumber,
        accountName: resolved.accountName,
        paystackRecipient: recipientCode,
      },
      select: {
        id: true,
        bankName: true,
        bankCode: true,
        accountNumber: true,
        accountName: true,
        paystackRecipient: true,
      },
    });

    return NextResponse.json({ vendor: updatedVendor }, { status: 200 });
  } catch (error) {
    console.error("Payout setup POST error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to verify bank account or create payout recipient",
      },
      { status: 400 },
    );
  }
}
