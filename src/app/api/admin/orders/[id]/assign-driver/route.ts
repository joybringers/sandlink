import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { generateCode } from "@/lib/refs";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }

    const { id } = await params;
    const { driverId, driverFee } = await req.json();
    if (!driverId || !driverFee) {
      return NextResponse.json({ error: "driverId and driverFee are required" }, { status: 400 });
    }

    const order = await db.order.findUnique({ where: { id } });
    if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
    if (!["ACCEPTED", "PAID"].includes(order.status)) {
      return NextResponse.json({ error: "Order cannot be assigned in its current state" }, { status: 400 });
    }

    const existing = await db.delivery.findUnique({ where: { orderId: id } });
    if (existing) return NextResponse.json({ error: "Driver already assigned" }, { status: 409 });

    const confirmCode = generateCode();

    const [delivery] = await db.$transaction([
      db.delivery.create({
        data: {
          orderId: id,
          driverId,
          confirmCode,
          driverFee: Number(driverFee),
        },
      }),
      db.order.update({ where: { id }, data: { status: "ASSIGNED" } }),
      db.notification.create({
        data: {
          userId: order.buyerId,
          type: "DRIVER_ASSIGNED",
          title: "Driver assigned",
          body: `A driver has been assigned to order ${order.reference}. Your delivery code is ${confirmCode}.`,
        },
      }),
    ]);

    const driver = await db.driver.findUnique({
      where: { id: driverId },
      select: { userId: true },
    });
    if (driver) {
      await db.notification.create({
        data: {
          userId: driver.userId,
          type: "DELIVERY_ASSIGNED",
          title: "New delivery",
          body: `You have a new delivery for order ${order.reference}.`,
        },
      });
    }

    return NextResponse.json({ delivery, confirmCode });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to assign driver" }, { status: 500 });
  }
}
