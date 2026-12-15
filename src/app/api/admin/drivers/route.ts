import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }
    const drivers = await db.driver.findMany({
      where: { status: "ACTIVE" },
      select: { id: true, fullName: true, phone: true, truckType: true, lga: true },
      orderBy: { fullName: "asc" },
    });
    return NextResponse.json({ drivers });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
