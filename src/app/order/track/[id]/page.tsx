"use client";

export const dynamic = "force-dynamic";


import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import {
  Package, Truck, CheckCircle2, Clock,
  Phone, ArrowLeft, Loader2, PartyPopper
} from "lucide-react";

function fmt(n: number) { return "â‚¦" + n.toLocaleString("en-NG"); }

type OrderStatus = "PENDING" | "PAID" | "ACCEPTED" | "ASSIGNED" | "IN_TRANSIT" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "DISPUTED";

type Step = { key: OrderStatus[]; label: string; sub: string; Icon: typeof Clock };
const STEPS: Step[] = [
  { key: ["PAID"],                                label: "Order placed",   sub: "Waiting for seller to confirm",      Icon: Package      },
  { key: ["ACCEPTED"],                            label: "Accepted",       sub: "Driver being assigned",              Icon: CheckCircle2 },
  { key: ["ASSIGNED", "IN_TRANSIT"],              label: "On the way",     sub: "Driver is heading to you",           Icon: Truck        },
  { key: ["DELIVERED", "COMPLETED"],              label: "Delivered",      sub: "Delivery confirmed",                 Icon: CheckCircle2 },
];

const SAND: Record<string, string> = { SHARP: "Sharp Sand", PLASTER: "Plaster Sand", FILLING: "Filling Sand" };

type Order = {
  id: string; reference: string; status: OrderStatus; totalAmount: number;
  deliveryAddress: string; deliveryLga: string; createdAt: string;
  items: { listing: { sandType: string; seller: { businessName: string; phone: string } }; loadType: string; quantity: number }[];
  delivery?: {
    confirmCode: string; driverFee: number;
    driver: { fullName: string; phone: string };
  };
};

function stepIndex(status: OrderStatus): number {
  return STEPS.findIndex((s) => s.key.includes(status));
}

function OrderTrackContent() {
  const { id }      = useParams<{ id: string }>();
  const search      = useSearchParams();
  const justPaid    = search.get("paid") === "1";

  const [order, setOrder]   = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then((r) => r.json())
      .then((d) => { if (d.order) setOrder(d.order); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <Loader2 size={28} className="animate-spin text-river" />
    </div>
  );

  if (!order) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-cream gap-3 px-4">
      <Package size={28} className="text-ink-200" />
      <p className="text-sm font-semibold text-ink">Order not found</p>
      <Link href="/" className="btn-primary inline-flex">Go home</Link>
    </div>
  );

  const currentStep = stepIndex(order.status);
  const seller = order.items[0]?.listing?.seller;
  const sandLabel = SAND[order.items[0]?.listing?.sandType ?? ""] ?? "";
  const loadsLabel = order.items.map((i) => `${i.quantity}Ã—${i.loadType}`).join(" + ");
  const isDelivered = ["DELIVERED", "COMPLETED"].includes(order.status);

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Track order</h1>
            <p className="text-xs text-ink-400 mt-0.5">{order.reference}</p>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper max-w-lg mx-auto space-y-5">

          {/* Paid banner */}
          {justPaid && !isDelivered && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-50 border border-green-100">
              <PartyPopper size={18} className="text-success flex-shrink-0" />
              <div>
                <p className="text-sm font-bold text-ink">Payment confirmed</p>
                <p className="text-xs text-ink-400 mt-0.5">Your order is now live. The seller will confirm it shortly.</p>
              </div>
            </div>
          )}

          {/* Summary card */}
          <div className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-ink-400 font-semibold uppercase tracking-wider">Your order</p>
                <p className="text-sm font-bold text-ink mt-1">{sandLabel} &middot; {loadsLabel}</p>
                <p className="text-xs text-ink-400 mt-0.5">{order.deliveryAddress} &middot; {order.deliveryLga}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs text-ink-400">Total paid</p>
                <p className="text-base font-black text-ink">{fmt(Number(order.totalAmount))}</p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="card p-5">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-4">Status</p>
            <div className="space-y-0">
              {STEPS.map((step, i) => {
                const done    = currentStep > i;
                const active  = currentStep === i;
                const Icon    = step.Icon;
                const isLast  = i === STEPS.length - 1;
                return (
                  <div key={i} className="flex items-stretch gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                        done || active ? "bg-river" : "bg-ink-100"
                      }`}>
                        <Icon size={14} className={done || active ? "text-white" : "text-ink-300"} />
                      </div>
                      {!isLast && <div className={`w-0.5 flex-1 my-1 ${done ? "bg-river" : "bg-ink-100"}`} />}
                    </div>
                    <div className={`flex-1 pb-5 ${isLast ? "" : ""}`}>
                      <p className={`text-sm font-bold leading-tight ${done || active ? "text-ink" : "text-ink-300"}`}>
                        {step.label}
                        {active && <span className="ml-2 inline-block w-1.5 h-1.5 rounded-full bg-river animate-pulse align-middle" />}
                      </p>
                      {(done || active) && <p className="text-xs text-ink-400 mt-0.5">{step.sub}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Confirm code â€” shown when driver is assigned */}
          {order.delivery && !isDelivered && (
            <div className="card p-5 space-y-3">
              <div>
                <p className="text-sm font-bold text-ink">Your delivery code</p>
                <p className="text-xs text-ink-500 mt-1 leading-relaxed">
                  Give this 4-digit code to the driver when your sand arrives to confirm delivery.
                </p>
              </div>
              <div className="flex justify-center gap-3">
                {order.delivery.confirmCode.split("").map((d, i) => (
                  <div key={i} className="w-14 h-14 bg-river-50 border-2 border-river rounded-2xl flex items-center justify-center text-xl font-black text-river">
                    {d}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Completed message */}
          {isDelivered && (
            <div className="card p-5 text-center space-y-3">
              <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={28} className="text-success" />
              </div>
              <div>
                <p className="text-base font-bold text-ink">Delivery complete</p>
                <p className="text-xs text-ink-400 mt-1">Your sand has been delivered. Thank you for using SandLink.</p>
              </div>
              <Link href="/" className="btn-primary inline-flex">Order again</Link>
            </div>
          )}

          {/* Seller & driver contacts */}
          {(seller || order.delivery?.driver) && (
            <div className="card p-5 space-y-3">
              <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider">Contacts</p>
              {seller && (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Package size={14} className="text-river" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-ink">{seller.businessName}</p>
                      <p className="text-xs text-ink-400">Seller</p>
                    </div>
                  </div>
                  <a href={`tel:${seller.phone}`} className="flex items-center gap-1.5 h-9 px-3 bg-river-50 text-river text-xs font-semibold rounded-xl hover:bg-river-100 transition-fast">
                    <Phone size={13} />Call
                  </a>
                </div>
              )}
              {order.delivery?.driver && (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Truck size={14} className="text-ink-400" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-ink">{order.delivery.driver.fullName}</p>
                      <p className="text-xs text-ink-400">Driver</p>
                    </div>
                  </div>
                  <a href={`tel:${order.delivery.driver.phone}`} className="flex items-center gap-1.5 h-9 px-3 bg-river-50 text-river text-xs font-semibold rounded-xl hover:bg-river-100 transition-fast">
                    <Phone size={13} />Call
                  </a>
                </div>
              )}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default function OrderTrackPage() {
  return (
    <Suspense>
      <OrderTrackContent />
    </Suspense>
  );
}
