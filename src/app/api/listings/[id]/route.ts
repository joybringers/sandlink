import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const listing = await db.listing.findUnique({
      where: { id },
      include: {
        seller: {
          select: {
            id: true, businessName: true, ownerName: true,
            lga: true, address: true, phone: true,
            status: true, verifiedAt: true,
          },
        },
      },
    });
    if (!listing) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ listing });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to load listing" }, { status: 500 });
  }
}
