import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const statusFilter = searchParams.get("status");

    const where: Record<string, unknown> = {};
    if (statusFilter && statusFilter !== "All") {
      const map: Record<string, string[]> = {
        Active:    ["PAID", "ACCEPTED", "ASSIGNED", "IN_TRANSIT"],
        Done:      ["DELIVERED", "COMPLETED"],
        Disputed:  ["DISPUTED"],
        Cancelled: ["CANCELLED", "REFUNDED"],
      };
      if (map[statusFilter]) where.status = { in: map[statusFilter] };
    }

    const orders = await db.order.findMany({
      where,
      include: {
        buyer: { select: { phone: true } },
        seller: { select: { businessName: true, lga: true } },
        items:  { include: { listing: { select: { sandType: true } } } },
        delivery: { select: { status: true, driver: { select: { fullName: true } } } },
        payment: { select: { status: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return NextResponse.json({ orders });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
