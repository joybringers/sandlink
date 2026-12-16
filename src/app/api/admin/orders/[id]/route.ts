import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  const order = await db.order.findUnique({
    where: { id },
    include: {
      buyer: { select: { phone: true } },
      items: {
        include: {
          listing: {
            include: { seller: { select: { businessName: true, phone: true, lga: true } } },
          },
        },
      },
      payment: true,
      delivery: {
        include: { driver: { select: { fullName: true, phone: true } } },
      },
    },
  });

  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({ order });
}
