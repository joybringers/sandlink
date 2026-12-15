import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session || session.role !== "DRIVER") {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }

    const { id } = await params;
    const { code } = await req.json();

    const driver = await db.driver.findUnique({ where: { userId: session.userId } });
    if (!driver) return NextResponse.json({ error: "Driver profile not found" }, { status: 404 });

    const delivery = await db.delivery.findFirst({
      where: { id, driverId: driver.id },
      include: { order: { select: { id: true, reference: true, buyerId: true, totalAmount: true, sellerId: true, seller: { select: { userId: true } } } } },
    });
    if (!delivery) return NextResponse.json({ error: "Delivery not found" }, { status: 404 });
    if (delivery.status === "DELIVERED") {
      return NextResponse.json({ error: "Already confirmed" }, { status: 400 });
    }

    if (delivery.confirmCode !== code) {
      return NextResponse.json({ error: "Incorrect code" }, { status: 422 });
    }

    const now = new Date();
    await db.$transaction([
      db.delivery.update({
        where: { id },
        data: { status: "DELIVERED", deliveredAt: now },
      }),
      db.order.update({
        where: { id: delivery.orderId },
        data: { status: "DELIVERED" },
      }),
      db.notification.create({
        data: {
          userId: delivery.order.buyerId,
          type: "ORDER_DELIVERED",
          title: "Delivered",
          body: `Your order ${delivery.order.reference} has been delivered.`,
        },
      }),
      db.notification.create({
        data: {
          userId: delivery.order.seller.userId,
          type: "ORDER_DELIVERED",
          title: "Order delivered",
          body: `Order ${delivery.order.reference} has been delivered successfully.`,
        },
      }),
    ]);

    return NextResponse.json({ ok: true, earnings: Number(delivery.driverFee) });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to confirm delivery" }, { status: 500 });
  }
}
