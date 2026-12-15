import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== "SELLER") {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }
    const seller = await db.seller.findUnique({ where: { userId: session.userId } });
    if (!seller) return NextResponse.json({ orders: [] });

    const orders = await db.order.findMany({
      where: { sellerId: seller.id },
      include: {
        items: { include: { listing: { select: { sandType: true } } } },
        payment: { select: { status: true, paidAt: true } },
        delivery: { select: { status: true, driver: { select: { fullName: true } } } },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ orders });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
