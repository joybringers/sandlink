import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { generateOtp, sendOtpSms } from "@/lib/otp";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const phone: string = (body.phone ?? "").replace(/\D/g, "");

    if (phone.length < 10 || phone.length > 11) {
      return NextResponse.json({ error: "Enter a valid Nigerian phone number" }, { status: 400 });
    }

    const code = generateOtp();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min

    try {
      await db.otpCode.create({ data: { phone, code, expiresAt } });
    } catch (err) {
      console.error("[otp/send] database error", err);
      return NextResponse.json({ error: "Could not save your code (database error). Try again." }, { status: 500 });
    }

    try {
      await sendOtpSms(phone, code);
    } catch (err) {
      console.error("[otp/send] sms error", err);
      return NextResponse.json({ error: "Could not send the SMS (SMS provider error). Try again." }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[otp/send]", err);
    return NextResponse.json({ error: "Failed to send code. Try again." }, { status: 500 });
  }
}
