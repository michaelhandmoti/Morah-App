import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  calculateSubOrderMoney,
  initializePaystackTransaction,
} from "@/lib/morah-payments";
import { FulfillmentType, ListingType } from "@/generate/prism";

interface CheckoutItemInput {
  listingId: string;
  quantity: number;
  fulfillment?: FulfillmentType | string;
  bookingSlot?: string;
  bookingNotes?: string;
}

interface CheckoutRequestBody {
  buyerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress?: string;
  deliveryCity?: string;
  deliveryState?: string;
  items: CheckoutItemInput[];
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CheckoutRequestBody;

    const customerName = body.customerName?.trim();
    const customerEmail = body.customerEmail?.trim();
    const customerPhone = body.customerPhone?.trim();

    if (
      !body.buyerId ||
      !customerName ||
      !customerEmail ||
      !customerPhone ||
      !Array.isArray(body.items) ||
      body.items.length === 0
    ) {
      return NextResponse.json(
        {
          error:
            "buyerId, customerName, customerEmail, customerPhone, and at least one item are required",
        },
        { status: 400 },
      );
    }

    for (const item of body.items) {
      if (
        !item.listingId ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        return NextResponse.json(
          {
            error:
              "Each item must have a valid listingId and positive integer quantity",
          },
          { status: 400 },
        );
      }
    }

    const listingIds = [...new Set(body.items.map((i) => i.listingId))];
    const listings = await prisma.listing.findMany({
      where: { id: { in: listingIds } },
      select: {
        id: true,
        vendorId: true,
        title: true,
        priceKobo: true,
        type: true,
        stock: true,
        isActive: true,
      },
    });

    if (listings.length !== listingIds.length) {
      return NextResponse.json(
        { error: "One or more listings could not be found" },
        { status: 404 },
      );
    }

    const listingMap = new Map(listings.map((l) => [l.id, l]));

    // Sum requested quantities per listing in case the same item appears twice
    const requestedQtyByListing = new Map<string, number>();
    for (const item of body.items) {
      requestedQtyByListing.set(
        item.listingId,
        (requestedQtyByListing.get(item.listingId) ?? 0) + item.quantity,
      );
    }

    for (const [listingId, totalQty] of requestedQtyByListing.entries()) {
      const dbListing = listingMap.get(listingId)!;

      if (!dbListing.isActive) {
        return NextResponse.json(
          { error: `"${dbListing.title}" is no longer available` },
          { status: 400 },
        );
      }

      if (
        dbListing.type === ListingType.PRODUCT &&
        typeof dbListing.stock === "number" &&
        totalQty > dbListing.stock
      ) {
        return NextResponse.json(
          {
            error:
              dbListing.stock <= 0
                ? `"${dbListing.title}" is out of stock`
                : `Only ${dbListing.stock} unit(s) of "${dbListing.title}" left in stock`,
          },
          { status: 400 },
        );
      }
    }

    const itemsByVendor = new Map<
      string,
      Array<{
        listingId: string;
        titleSnapshot: string;
        unitPriceKobo: bigint;
        quantity: number;
        lineTotalKobo: bigint;
        fulfillment: FulfillmentType;
        bookingSlot: Date | null;
        bookingNotes: string | null;
      }>
    >();

    for (const item of body.items) {
      const dbListing = listingMap.get(item.listingId)!;
      const qtyBig = BigInt(item.quantity);
      const lineTotalKobo = dbListing.priceKobo * qtyBig;

      const parsedSlot =
        item.bookingSlot && !Number.isNaN(Date.parse(item.bookingSlot))
          ? new Date(item.bookingSlot)
          : null;

      const existing = itemsByVendor.get(dbListing.vendorId) ?? [];
      existing.push({
        listingId: dbListing.id,
        titleSnapshot: dbListing.title,
        unitPriceKobo: dbListing.priceKobo,
        quantity: item.quantity,
        lineTotalKobo,
        fulfillment:
          item.fulfillment === FulfillmentType.SERVICE_BOOKING ||
          item.fulfillment === "SERVICE_SLOT" ||
          String(dbListing.type) === "SERVICE"
            ? FulfillmentType.SERVICE_BOOKING
            : item.fulfillment === FulfillmentType.PICKUP ||
                item.fulfillment === "PICKUP"
              ? FulfillmentType.PICKUP
              : FulfillmentType.DELIVERY,
        bookingSlot: parsedSlot,
        bookingNotes: item.bookingNotes ?? null,
      });
      itemsByVendor.set(dbListing.vendorId, existing);
    }

    let orderTotalKobo = BigInt(0);
    const subOrderPayloads = Array.from(itemsByVendor.entries()).map(
      ([vendorId, vendorItems]) => {
        const subtotalKobo = vendorItems.reduce(
          (acc, entry) => acc + entry.lineTotalKobo,
          BigInt(0),
        );
        const deliveryFeeKobo = BigInt(0);
        const split = calculateSubOrderMoney(subtotalKobo, deliveryFeeKobo);
        const subOrderGrossKobo = subtotalKobo + deliveryFeeKobo;
        orderTotalKobo += subOrderGrossKobo;

        const firstServiceSlot =
          vendorItems.find((i) => i.bookingSlot)?.bookingSlot ?? null;
        const firstServiceNotes =
          vendorItems.find((i) => i.bookingNotes)?.bookingNotes ?? null;

        return {
          vendorId,
          subtotalKobo: split.subtotalKobo,
          deliveryFeeKobo: split.deliveryFeeKobo,
          platformFeeKobo: split.platformFeeKobo,
          vendorPayoutKobo: split.vendorPayoutKobo,
          bookingSlot: firstServiceSlot,
          bookingNotes: firstServiceNotes,
          items: {
            create: vendorItems.map((entry) => ({
              listingId: entry.listingId,
              titleSnapshot: entry.titleSnapshot,
              unitPriceKobo: entry.unitPriceKobo,
              quantity: entry.quantity,
              fulfillment: entry.fulfillment,
            })),
          },
        };
      },
    );

    const uniqueSuffix = crypto.randomBytes(4).toString("hex").toUpperCase();
    const orderNumber = `MRH-${Date.now()}-${uniqueSuffix}`;
    const paystackRef = `PAYSTACK_${orderNumber}`;

    const createdOrder = await prisma.$transaction(
      async (tx) => {
        return tx.order.create({
          data: {
            orderNumber,
            buyerId: body.buyerId,
            customerName,
            customerEmail,
            customerPhone,
            deliveryAddress: body.deliveryAddress ?? null,
            deliveryCity: body.deliveryCity ?? null,
            deliveryState: body.deliveryState ?? null,
            totalAmountKobo: orderTotalKobo,
            currency: "NGN",
            paystackRef,
            isPaid: false,
            subOrders: {
              create: subOrderPayloads,
            },
          },
        });
      },
      {
        maxWait: 10000,
        timeout: 20000,
      },
    );

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? req.nextUrl.origin;
    const paystackInit = await initializePaystackTransaction({
      email: customerEmail,
      amountKobo: createdOrder.totalAmountKobo,
      reference: createdOrder.paystackRef,
      callbackUrl: `${appUrl}/orders/${createdOrder.orderNumber}`,
      metadata: {
        orderId: createdOrder.id,
        orderNumber: createdOrder.orderNumber,
        buyerId: createdOrder.buyerId,
        customerName,
        customerPhone,
      },
    });

    await prisma.order.update({
      where: { id: createdOrder.id },
      data: {
        paystackAccess: paystackInit.data?.access_code ?? null,
      },
    });

    return NextResponse.json(
      {
        orderId: createdOrder.id,
        orderNumber: createdOrder.orderNumber,
        paystackRef: createdOrder.paystackRef,
        totalAmountKobo: createdOrder.totalAmountKobo.toString(),
        authorizationUrl: paystackInit.data?.authorization_url,
        accessCode: paystackInit.data?.access_code,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Unable to initialize multi-vendor checkout" },
      { status: 500 },
    );
  }
}
