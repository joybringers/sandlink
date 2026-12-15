import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { generateRef } from "@/lib/refs";

const PLATFORM_FEE = 0.06;
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Please sign in first" }, { status: 401 });
    }

    const { listingId, loads5t = 0, loads10t = 0, deliveryLga, deliveryAddress, deliveryNotes } =
      await req.json();

    if (!listingId || (loads5t === 0 && loads10t === 0) || !deliveryLga || !deliveryAddress) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const listing = await db.listing.findUnique({
      where: { id: listingId },
      include: { seller: { select: { id: true, userId: true } } },
    });
    if (!listing || !listing.available) {
      return NextResponse.json({ error: "Listing not available" }, { status: 404 });
    }

    const total5t  = Number(listing.price5t)  * Number(loads5t);
    const total10t = Number(listing.price10t) * Number(loads10t);
    const totalAmount = total5t + total10t;

    const reference = generateRef();

    const order = await db.order.create({
      data: {
        reference,
        buyerId:  session.userId,
        sellerId: listing.seller.id,
        deliveryAddress,
        deliveryLga,
        deliveryNotes: deliveryNotes || null,
        totalAmount,
        items: {
          create: [
            ...(loads5t  > 0 ? [{ listingId, loadType: "5T",  quantity: Number(loads5t),  unitPrice: Number(listing.price5t),  total: total5t  }] : []),
            ...(loads10t > 0 ? [{ listingId, loadType: "10T", quantity: Number(loads10t), unitPrice: Number(listing.price10t), total: total10t }] : []),
          ],
        },
      },
    });

    if (!process.env.PAYSTACK_SECRET_KEY) {
      return NextResponse.json({ error: "Paystack is not configured" }, { status: 503 });
    }

    const paystackRef = `SL-${Date.now()}-${order.id.slice(-6)}`;
    const buyer = await db.user.findUnique({ where: { id: session.userId } });

    const psRes = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: `${buyer?.phone.replace("+", "")}@sandlink.app`,
        amount: Math.round(totalAmount * 100),
        currency: "NGN",
        reference: paystackRef,
        callback_url: `${APP_URL}/api/payments/paystack/callback`,
        metadata: { orderId: order.id, buyerId: session.userId },
      }),
    });

    const psData = await psRes.json();
    if (!psData.status || !psData.data?.authorization_url) {
      await db.order.delete({ where: { id: order.id } });
      return NextResponse.json(
        { error: psData.message || "Paystack initialisation failed" },
        { status: 500 }
      );
    }

    await db.payment.create({
      data: {
        orderId: order.id,
        paystackRef,
        amount: totalAmount,
        status: "PENDING",
      },
    });

    return NextResponse.json({
      orderId: order.id,
      reference: order.reference,
      paystackUrl: psData.data.authorization_url,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to place order" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

    const orders = await db.order.findMany({
      where: { buyerId: session.userId },
      include: {
        items: { include: { listing: { select: { sandType: true } } } },
        delivery: { select: { status: true, confirmCode: true } },
        payment: { select: { status: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ orders });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
