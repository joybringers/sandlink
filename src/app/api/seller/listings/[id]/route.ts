import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

async function getOwnListing(listingId: string, userId: string) {
  const seller = await db.seller.findUnique({ where: { userId } });
  if (!seller) return null;
  return db.listing.findFirst({ where: { id: listingId, sellerId: seller.id } });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session || session.role !== "SELLER") {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }
    const { id } = await params;
    const existing = await getOwnListing(id, session.userId);
    if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const body = await req.json();
    const data: Record<string, unknown> = {};
    if (body.price5t  !== undefined) data.price5t  = Number(body.price5t);
    if (body.price10t !== undefined) data.price10t = Number(body.price10t);
    if (body.minLoads !== undefined) data.minLoads = Number(body.minLoads);
    if (body.available !== undefined) data.available = Boolean(body.available);
    if (body.description !== undefined) data.description = body.description;
    if (body.deliveryLgas !== undefined) data.deliveryLgas = body.deliveryLgas;

    const listing = await db.listing.update({ where: { id }, data });
    return NextResponse.json({ listing });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update listing" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session || session.role !== "SELLER") {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }
    const { id } = await params;
    const existing = await getOwnListing(id, session.userId);
    if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

    await db.listing.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to delete listing" }, { status: 500 });
  }
}
