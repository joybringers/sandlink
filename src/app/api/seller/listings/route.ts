import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== "SELLER") {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }
    const seller = await db.seller.findUnique({ where: { userId: session.userId } });
    if (!seller) return NextResponse.json({ listings: [] });

    const listings = await db.listing.findMany({
      where: { sellerId: seller.id },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ listings });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.role !== "SELLER") {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }
    const seller = await db.seller.findUnique({ where: { userId: session.userId } });
    if (!seller) return NextResponse.json({ error: "Seller profile not found" }, { status: 404 });

    const { sandType, price5t, price10t, minLoads, maxLoads, description, deliveryLgas } =
      await req.json();

    if (!sandType || !price5t || !price10t || !deliveryLgas?.length) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const listing = await db.listing.create({
      data: {
        sellerId: seller.id,
        sandType: sandType.toUpperCase(),
        price5t: Number(price5t),
        price10t: Number(price10t),
        minLoads: Number(minLoads ?? 1),
        maxLoads: maxLoads ? Number(maxLoads) : null,
        description: description || null,
        lga: seller.lga,
        deliveryLgas,
      },
    });
    return NextResponse.json({ listing }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create listing" }, { status: 500 });
  }
}
