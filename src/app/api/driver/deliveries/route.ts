import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== "DRIVER") {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }
    const driver = await db.driver.findUnique({ where: { userId: session.userId } });
    if (!driver) return NextResponse.json({ deliveries: [] });

    const deliveries = await db.delivery.findMany({
      where: { driverId: driver.id },
      include: {
        order: {
          include: {
            items: { include: { listing: { select: { sandType: true } } } },
            seller: { select: { businessName: true, address: true, phone: true } },
            buyer:  { select: { phone: true } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ deliveries });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
