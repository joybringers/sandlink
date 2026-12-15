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
    return NextResponse.json({ seller });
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
    const existing = await db.seller.findUnique({ where: { userId: session.userId } });
    if (existing) return NextResponse.json({ seller: existing });

    const { businessName, ownerName, lga, address, phone } = await req.json();
    if (!businessName || !ownerName || !lga || !address || !phone) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const seller = await db.seller.create({
      data: { userId: session.userId, businessName, ownerName, lga, address, phone },
    });
    return NextResponse.json({ seller }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create profile" }, { status: 500 });
  }
}
