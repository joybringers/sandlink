import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type")?.toUpperCase();
    const lga = searchParams.get("lga");
    const sort = searchParams.get("sort") ?? "best";

    const where: Record<string, unknown> = { available: true };
    if (type && ["SHARP", "PLASTER", "FILLING"].includes(type)) {
      where.sandType = type;
    }
    if (lga && lga !== "All LGAs") {
      where.deliveryLgas = { has: lga };
    }

    const listings = await db.listing.findMany({
      where,
      include: {
        seller: {
          select: { id: true, businessName: true, lga: true, status: true, verifiedAt: true },
        },
      },
      orderBy:
        sort === "low"  ? { price5t: "asc" }  :
        sort === "high" ? { price5t: "desc" } :
                          { ratingCount: "desc" },
    });

    return NextResponse.json({ listings });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to load listings" }, { status: 500 });
  }
}
