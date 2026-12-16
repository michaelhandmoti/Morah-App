import { NextRequest, NextResponse } from "next/server";
import { resolveActorUserId } from "@/lib/morah-auth";
import { requestVendorPayout } from "@/lib/morah-payouts";

function parsePositiveKobo(input: unknown): bigint {
  if (typeof input === "bigint") {
    return input > BigInt(0) ? input : BigInt(0);
  }
  if (typeof input === "number" && Number.isFinite(input) && input > 0) {
    return BigInt(Math.trunc(input));
  }
  if (typeof input === "string") {
    const trimmed = input.trim();
    if (!/^\d+$/.test(trimmed)) {
      return BigInt(0);
    }
    return BigInt(trimmed);
  }
  return BigInt(0);
}

function parseNairaToKobo(input: unknown): bigint {
  if (input === undefined || input === null) {
    return BigInt(0);
  }

  if (typeof input === "number") {
    if (!Number.isFinite(input) || input <= 0) {
      return BigInt(0);
    }
    const fixed = input.toFixed(2);
    const [whole, fraction = "00"] = fixed.split(".");
    return BigInt(whole) * BigInt(100) + BigInt(fraction);
  }

  if (typeof input === "string") {
    const cleaned = input.replace(/,/g, "").trim();
    if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) {
      return BigInt(0);
    }
    const [whole, fraction = ""] = cleaned.split(".");
    const kobo = BigInt(whole) * BigInt(100) + BigInt(fraction.padEnd(2, "0"));
    return kobo > BigInt(0) ? kobo : BigInt(0);
  }

  return BigInt(0);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ vendorId: string }> },
) {
  try {
    const { vendorId } = await context.params;
    const body = (await req.json().catch(() => ({}))) as {
      amountKobo?: string | number;
      amountNaira?: string | number;
      note?: string;
      actorUserId?: string;
      userId?: string;
    };

    const actorUserId = await resolveActorUserId(
      req,
      body.actorUserId ?? body.userId,
    );

    if (!actorUserId) {
      return NextResponse.json(
        { error: "Authenticated user is required" },
        { status: 401 },
      );
    }

    let amountKobo = parsePositiveKobo(body.amountKobo);
    if (amountKobo <= BigInt(0) && body.amountNaira !== undefined) {
      amountKobo = parseNairaToKobo(body.amountNaira);
    }

    const result = await requestVendorPayout({
      vendorId,
      actorUserId,
      amountKobo,
      note: body.note,
    });

    return NextResponse.json(
      {
        vendorId: result.vendor.id,
        availableBalanceKobo: result.vendor.availableBalanceKobo.toString(),
        pendingEscrowKobo: result.vendor.pendingEscrowKobo.toString(),
        ledgerEntryId: result.ledgerEntry.id,
        reference: result.ledgerEntry.reference,
        transferCode: result.transferCode,
      },
      { status: 201 },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to process payout";
    const status = message.includes("Unauthorized")
      ? 403
      : message.includes("not found")
        ? 404
        : 400;

    return NextResponse.json({ error: message }, { status });
  }
}
