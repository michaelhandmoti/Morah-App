import { NextRequest, NextResponse } from "next/server";
import { resolveSubOrderDispute } from "@/lib/morah-disputes";
import { resolveActorUserId } from "@/lib/morah-auth";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ subOrderId: string }> },
) {
  try {
    const { subOrderId } = await context.params;
    const body = (await req.json().catch(() => ({}))) as {
      outcome?: "RELEASE_TO_VENDOR" | "REFUND_BUYER";
      resolution?: string;
      buyerId?: string;
      actorUserId?: string;
    };

    if (
      body.outcome !== "RELEASE_TO_VENDOR" &&
      body.outcome !== "REFUND_BUYER"
    ) {
      return NextResponse.json(
        { error: "outcome must be RELEASE_TO_VENDOR or REFUND_BUYER" },
        { status: 400 },
      );
    }

    const actorUserId = await resolveActorUserId(
      req,
      body.actorUserId ?? body.buyerId,
    );

    const result = await resolveSubOrderDispute({
      subOrderId,
      outcome: body.outcome,
      resolution: body.resolution ?? "",
      buyerId: actorUserId ?? undefined,
    });

    return NextResponse.json(
      {
        outcome: result.outcome,
        subOrderId: result.subOrder.id,
        status: result.subOrder.status,
        escrowStatus: result.subOrder.escrowStatus,
      },
      { status: 200 },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to resolve dispute";
    const status = message.includes("Unauthorized")
      ? 403
      : message.includes("not found")
        ? 404
        : 400;

    return NextResponse.json({ error: message }, { status });
  }
}
