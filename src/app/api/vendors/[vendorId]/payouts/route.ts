import { NextRequest, NextResponse } from "next/server";
import { resolveActorUserId } from "@/lib/morah-auth";
import { requestVendorPayout } from "@/lib/morah-payouts";

function parsePositiveKobo(input: unknown): bigint {
  if (typeof input === "bigint") {
    return input;
  }
  if (typeof input === "number" && Number.isFinite(input)) {
    return BigInt(Math.trunc(input));
  }
  if (typeof input === "string") {
    const cleaned = input.replace(/[^0-9]/g, "");
    if (!cleaned) {
      return BigInt(0);
    }
    return BigInt(cleaned);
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
      const nairaNum = Number(body.amountNaira);
      if (Number.isFinite(nairaNum) && nairaNum > 0) {
        amountKobo = BigInt(Math.round(nairaNum * 100));
      }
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
