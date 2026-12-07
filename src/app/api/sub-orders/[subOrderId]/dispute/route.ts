import { NextRequest, NextResponse } from "next/server";
import { openSubOrderDispute } from "@/lib/morah-disputes";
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
      reason?: string;
      details?: string;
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

    const result = await openSubOrderDispute({
      subOrderId,
      buyerId: actorUserId,
      reason: body.reason ?? "",
      details: body.details ?? "",
    });

    return NextResponse.json(
      {
        disputeId: result.dispute.id,
        subOrderId: result.subOrder.id,
        status: result.subOrder.status,
        escrowStatus: result.subOrder.escrowStatus,
      },
      { status: 201 },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to open dispute";
    const status = message.includes("Unauthorized")
      ? 403
      : message.includes("not found")
        ? 404
        : 400;

    return NextResponse.json({ error: message }, { status });
  }
}
