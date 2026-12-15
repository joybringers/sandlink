import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

    const { id } = await params;

    const order = await db.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            listing: { select: { sandType: true, price5t: true, price10t: true } },
          },
        },
        seller: { select: { businessName: true, phone: true, address: true } },
        delivery: {
          select: {
            status: true,
            confirmCode: true,
            driverFee: true,
            pickedUpAt: true,
            deliveredAt: true,
            driver: { select: { fullName: true, phone: true, truckType: true, plateNumber: true } },
          },
        },
        payment: { select: { status: true, paidAt: true } },
      },
    });

    if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    const isOwner = order.buyerId === session.userId;
    const isSeller = session.role === "SELLER";
    const isAdmin = session.role === "ADMIN";
    if (!isOwner && !isSeller && !isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json({ order });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
