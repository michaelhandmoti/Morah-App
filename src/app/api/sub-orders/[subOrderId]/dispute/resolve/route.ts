import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { resolveSubOrderDispute } from "@/lib/morah-disputes";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ subOrderId: string }> },
) {
  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { id: sessionUser.id },
      select: { role: true },
    });

    if (!dbUser || dbUser.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { subOrderId } = await context.params;
    const body = (await req.json().catch(() => ({}))) as {
      outcome?: "RELEASE_TO_VENDOR" | "REFUND_BUYER";
      resolution?: string;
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

    const result = await resolveSubOrderDispute({
      subOrderId,
      outcome: body.outcome,
      resolution: body.resolution ?? "",
      buyerId: sessionUser.id,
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
