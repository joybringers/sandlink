import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-paystack-signature") ?? "";

  const secret = process.env.PAYSTACK_SECRET_KEY ?? "";
  const hash = crypto.createHmac("sha512", secret).update(rawBody).digest("hex");
  if (hash !== signature) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const event = JSON.parse(rawBody);
  if (event.event !== "charge.success") {
    return NextResponse.json({ ok: true });
  }

  const { reference, metadata } = event.data ?? {};
  if (!reference) return NextResponse.json({ ok: true });

  try {
    const payment = await db.payment.findUnique({ where: { paystackRef: reference } });
    if (!payment) return NextResponse.json({ ok: true });
    if (payment.status === "SUCCESS") return NextResponse.json({ ok: true });

    await db.payment.update({
      where: { id: payment.id },
      data: { status: "SUCCESS", paidAt: new Date() },
    });

    const order = await db.order.update({
      where: { id: payment.orderId },
      data: { status: "PAID" },
      select: { sellerId: true, reference: true, seller: { select: { userId: true } } },
    });

    await db.notification.create({
      data: {
        userId: order.seller.userId,
        type: "ORDER_PAID",
        title: "New order",
        body: `Order ${order.reference} has been paid. Please accept it.`,
      },
    });

    if (metadata?.buyerId) {
      await db.notification.create({
        data: {
          userId: metadata.buyerId,
          type: "PAYMENT_CONFIRMED",
          title: "Payment confirmed",
          body: `Your payment for order ${order.reference} was successful.`,
        },
      });
    }
  } catch (err) {
    console.error("Webhook error:", err);
  }

  return NextResponse.json({ ok: true });
}
