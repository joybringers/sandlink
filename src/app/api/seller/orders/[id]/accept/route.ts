import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session || session.role !== "SELLER") {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }
    const { id } = await params;
    const { action } = await req.json(); // "accept" | "reject"

    const seller = await db.seller.findUnique({ where: { userId: session.userId } });
    if (!seller) return NextResponse.json({ error: "Seller profile not found" }, { status: 404 });

    const order = await db.order.findFirst({ where: { id, sellerId: seller.id } });
    if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
    if (order.status !== "PAID") {
      return NextResponse.json({ error: "Order cannot be accepted in its current state" }, { status: 400 });
    }

    const newStatus = action === "accept" ? "ACCEPTED" : "CANCELLED";
    const updated = await db.order.update({
      where: { id },
      data: { status: newStatus },
    });

    if (newStatus === "ACCEPTED") {
      await db.notification.create({
        data: {
          userId: order.buyerId,
          type: "ORDER_ACCEPTED",
          title: "Order accepted",
          body: `Your order ${order.reference} has been accepted by the seller.`,
        },
      });
    }

    return NextResponse.json({ order: updated });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}
