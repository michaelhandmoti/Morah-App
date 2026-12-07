import { NextRequest, NextResponse } from "next/server";
import { releaseSubOrderEscrow } from "@/lib/morah-escrow";
import { resolveActorUserId } from "@/lib/morah-auth";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ subOrderId: string }> },
) {
  try {
    const { subOrderId } = await context.params;
    const body = (await req.json().catch(() => ({}))) as {
      buyerId?: string;
      actorUserId?: string;
    };

    const actorUserId = await resolveActorUserId(
      req,
      body.actorUserId ?? body.buyerId,
    );

    if (!actorUserId) {
      return NextResponse.json(
        { error: "buyerId or authenticated user is required" },
        { status: 400 },
      );
    }

    const updatedSubOrder = await releaseSubOrderEscrow({
      subOrderId,
      buyerId: actorUserId,
    });

    return NextResponse.json(
      {
        id: updatedSubOrder.id,
        status: updatedSubOrder.status,
        escrowStatus: updatedSubOrder.escrowStatus,
        deliveredAt: updatedSubOrder.deliveredAt ?? null,
        confirmedAt:
          updatedSubOrder.confirmedAt ?? updatedSubOrder.releasedAt ?? null,
        releasedAt: updatedSubOrder.releasedAt ?? null,
        updatedAt: updatedSubOrder.updatedAt,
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
