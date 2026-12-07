import { NextRequest, NextResponse } from "next/server";
import { releaseSubOrderEscrow } from "@/lib/morah-escrow";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ subOrderId: string }> },
) {
  try {
    const { subOrderId } = await context.params;
    const body = (await req.json()) as { buyerId?: string };

    if (!body.buyerId) {
      return NextResponse.json(
        { error: "buyerId is required" },
        { status: 400 },
      );
    }

    const updatedSubOrder = await releaseSubOrderEscrow({
      subOrderId,
      buyerId: body.buyerId,
    });

    return NextResponse.json(
      {
        id: updatedSubOrder.id,
        status: updatedSubOrder.status,
        escrowStatus: updatedSubOrder.escrowStatus,
        releasedAt: updatedSubOrder.releasedAt,
      },
      { status: 200 },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to release escrow";
    const status = message.includes("Unauthorized")
      ? 403
      : message.includes("not found")
        ? 404
        : 400;

    return NextResponse.json({ error: message }, { status });
  }
}
