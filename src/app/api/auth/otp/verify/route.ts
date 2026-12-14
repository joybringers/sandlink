import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createSession, SESSION_COOKIE } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const phone: string = (body.phone ?? "").replace(/\D/g, "");
    const code: string  = (body.code  ?? "").trim();
    const role: string  = body.role   ?? "BUYER";

    if (!phone || !code || !role) {
      return NextResponse.json({ error: "phone, code and role are required" }, { status: 400 });
    }

    const otp = await db.otpCode.findFirst({
      where: {
        phone,
        code,
        used: false,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!otp) {
      return NextResponse.json({ error: "Invalid or expired code" }, { status: 401 });
    }

    await db.otpCode.update({ where: { id: otp.id }, data: { used: true } });

    // Find or create the user
    let user = await db.user.findUnique({ where: { phone } });
    if (!user) {
      user = await db.user.create({ data: { phone, role: role as never } });
    }

    const token = await createSession({
      userId: user.id,
      phone: user.phone,
      role: user.role,
    });

    const res = NextResponse.json({ success: true, role: user.role });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return res;
  } catch (err) {
    console.error("[otp/verify]", err);
    return NextResponse.json({ error: "Verification failed. Try again." }, { status: 500 });
  }
}
