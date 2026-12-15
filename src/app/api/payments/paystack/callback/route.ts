import { NextRequest, NextResponse } from "next/server";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const reference = searchParams.get("reference");

  if (!reference) {
    return NextResponse.redirect(`${APP_URL}/orders?error=payment_failed`);
  }

  try {
    const verifyRes = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
    });
    const verifyData = await verifyRes.json();

    if (verifyData.status && verifyData.data?.status === "success") {
      const orderId = verifyData.data?.metadata?.orderId;
      if (orderId) {
        return NextResponse.redirect(`${APP_URL}/order/track/${orderId}?paid=1`);
      }
    }
    return NextResponse.redirect(`${APP_URL}/orders?error=payment_failed`);
  } catch {
    return NextResponse.redirect(`${APP_URL}/orders?error=payment_failed`);
  }
}
