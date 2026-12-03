"use client";

import Link from "next/link";
import {
  ArrowLeft, Package, Truck, Phone, MapPin,
  CheckCircle2, XCircle, Clock, Shield, AlertTriangle, ArrowRight
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

function fmt(n: number) { return "\u20A6" + n.toLocaleString("en-NG"); }

type OrderStatus = "placed" | "accepted" | "on_way" | "delivered" | "done" | "disputed";

const ORDER = {
  id: "SL-2026-00848",
  status: "placed" as OrderStatus,
  sand: "Sharp Sand",
  igbo: "Nkume Oji",
  loads5t: 1,
  loads10t: 0,
  pricePerLoad5t: 21000,
  total: 21000,
  commission: 1260,
  payout: 19740,
  slot: "18 Nov 2026 \u00B7 PM",
  deadline: "2 hrs 14 min left",
  buyer: { lga: "Abakaliki", phone: "+234 802 XXX XXXX" },
  driver: { name: "Chukwuemeka Eze", phone: "+234 803 XXX XXXX", plate: "KLA 234 EBY" },
};

const STATUS_LABEL: Record<OrderStatus, string> = {
  placed:    "New order",
  accepted:  "Accepted",
  on_way:    "On the way",
  delivered: "Delivered",
  done:      "Completed",
  disputed:  "Disputed",
};

export default function SellerOrderDetailPage() {
  const [status, setStatus] = useState<OrderStatus>(ORDER.status);
  const [declined, setDeclined] = useState(false);
  const router = useRouter();

  const isNew      = status === "placed";
  const isAccepted = status === "accepted";
  const isOnWay    = status === "on_way";
  const isDelivered = status === "delivered";
  const isDone     = status === "done";
  const isDisputed = status === "disputed";
  const inProgress = isAccepted || isOnWay;

  if (declined) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream p-6">
        <div className="card p-8 max-w-sm w-full text-center">
          <XCircle size={40} className="text-danger mx-auto mb-4" />
          <h2 className="text-lg font-bold text-ink mb-2">Order declined</h2>
          <p className="text-sm text-ink-500 mb-6">The buyer will be notified and refunded.</p>
          <Link href="/seller/orders" className="btn-primary w-full">
            Back to orders
            <ArrowRight size={18} className="ml-auto" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/seller/orders" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Orders</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink truncate">{ORDER.id}</h1>
          </div>
          {isNew      && <span className="badge-orange">{ORDER.deadline}</span>}
          {isAccepted && <span className="badge-blue">Accepted</span>}
          {isOnWay    && <span className="badge-blue">On the way</span>}
          {isDelivered && <span className="badge-blue">Delivered</span>}
          {isDone     && <span className="badge-green">Completed</span>}
          {isDisputed && <span className="badge-red">Disputed</span>}
        </div>
      </header>

      <main className="flex-1 py-5 pb-28">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {isNew && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
              <Clock size={16} className="text-amber-500 flex-shrink-0" />
              <p className="text-sm font-semibold text-ink">
                Accept or decline within <span className="text-amber-600 font-bold">{ORDER.deadline}</span>.
              </p>
            </div>
          )}

          {isDisputed && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-200">
              <AlertTriangle size={16} className="text-danger flex-shrink-0" />
              <p className="text-sm font-semibold text-ink">This order is under dispute. Payment is held until resolved.</p>
            </div>
          )}

          {isDone && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-50 border border-green-200">
              <CheckCircle2 size={16} className="text-success flex-shrink-0" />
              <p className="text-sm font-bold text-ink">Payout of {fmt(ORDER.payout)} has been released to your account.</p>
            </div>
          )}

          {/* Order details */}
          <div className="card p-5">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-4">Order details</p>
            <div className="flex items-center gap-2 mb-3">
              <Package size={15} className="text-ink-400" />
              <span className="text-sm font-bold text-ink">{ORDER.sand}</span>
              <span className="text-xs text-ink-400">({ORDER.igbo})</span>
            </div>
            <div className="space-y-2.5 text-sm">
              {ORDER.loads5t > 0 && (
                <div className="flex justify-between gap-2">
                  <span className="text-ink-400">5T{' \u00D7 '}{ORDER.loads5t} load{ORDER.loads5t > 1 ? "s" : ""}</span>
                  <span className="font-semibold text-ink">{fmt(ORDER.loads5t * ORDER.pricePerLoad5t)}</span>
                </div>
              )}
              <div className="flex justify-between gap-2">
                <span className="text-ink-400">Delivery slot</span>
                <span className="font-semibold text-ink">{ORDER.slot}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={13} className="text-ink-400 flex-shrink-0" />
                <span className="text-ink-400">Delivery LGA</span>
                <span className="font-semibold text-ink ml-auto">{ORDER.buyer.lga}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-ink-100 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-ink-400">Order total</span>
                <span className="font-semibold text-ink">{fmt(ORDER.total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-ink-400">Platform fee (6%)</span>
                <span className="font-semibold text-ink">{'\u2212'}{fmt(ORDER.commission)}</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-ink-100">
                <span className="flex items-center gap-1.5 font-semibold text-ink">
                  <Shield size={12} className="text-river" />
                  Your payout
                </span>
                <span className="font-black text-success">{fmt(ORDER.payout)}</span>
              </div>
            </div>
          </div>

          {/* Buyer */}
          <div className="card p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-black text-river">B</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-ink">Buyer</p>
              <p className="text-xs text-ink-400 mt-0.5">{ORDER.buyer.lga}</p>
            </div>
            <a href={`tel:${ORDER.buyer.phone}`} className="flex items-center gap-1 text-sm font-semibold text-river hover:underline">
              <Phone size={13} /> Call
            </a>
          </div>

          {/* Driver */}
          {(inProgress || isDelivered || isDone) && (
            <div className="card p-4 flex items-center gap-4">
              <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Truck size={16} className="text-river" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-ink">{ORDER.driver.name}</p>
                <p className="text-xs text-ink-400 mt-0.5">{ORDER.driver.plate}</p>
              </div>
              <a href={`tel:${ORDER.driver.phone}`} className="flex items-center gap-1 text-sm font-semibold text-river hover:underline">
                <Phone size={13} /> Call
              </a>
            </div>
          )}

          {/* Status info for in-progress */}
          {isAccepted && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
              <Truck size={16} className="text-river flex-shrink-0" />
              <p className="text-sm text-ink-600">A driver has been assigned. Mark the order on its way once your driver picks up the load.</p>
            </div>
          )}

          {isOnWay && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
              <Truck size={16} className="text-river flex-shrink-0" />
              <p className="text-sm text-ink-600">Your driver is on the way. The buyer will confirm delivery using their 4-digit SMS code.</p>
            </div>
          )}

        </div>
      </main>

      {/* Sticky CTA */}
      {isNew && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 py-4">
          <div className="page-wrapper max-w-2xl mx-auto flex gap-3">
            <button
              onClick={() => setDeclined(true)}
              className="flex-1 h-12 flex items-center justify-center gap-2 border-2 border-danger text-danger font-semibold rounded-2xl hover:bg-red-50 transition-fast text-sm"
            >
              <XCircle size={16} /> Decline
            </button>
            <button
              onClick={() => setStatus("accepted")}
              className="flex-1 h-12 flex items-center justify-center gap-2 bg-river text-white font-semibold rounded-2xl hover:bg-river-700 transition-fast text-sm"
            >
              <CheckCircle2 size={16} /> Accept order
            </button>
          </div>
        </div>
      )}

      {isAccepted && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 py-4">
          <div className="page-wrapper max-w-2xl mx-auto">
            <button
              onClick={() => setStatus("on_way")}
              className="btn-primary w-full"
            >
              <Truck size={18} /> Mark as on the way
            </button>
          </div>
        </div>
      )}

      {isOnWay && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 py-4">
          <div className="page-wrapper max-w-2xl mx-auto">
            <button
              onClick={() => { setStatus("done"); router.push("/seller/orders"); }}
              className="btn-primary w-full"
            >
              <CheckCircle2 size={18} /> Confirm delivery
            </button>
          </div>
        </div>
      )}

    </div>
  );
}