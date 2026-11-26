import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Package, Truck, Phone, MapPin,
  CheckCircle2, XCircle, Clock, Shield, AlertTriangle
} from "lucide-react";

export const metadata: Metadata = { title: "Order detail" };

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

type OrderStatus = "placed" | "accepted" | "on_way" | "delivered" | "done" | "disputed";

const ORDER = {
  id: "SL-2026-00831",
  status: "placed" as OrderStatus,
  sand: "Sharp Sand",
  igbo: "Nkume Oji",
  loads5t: 2,
  loads10t: 0,
  pricePerLoad5t: 21000,
  total: 42000,
  commission: 2520,
  payout: 39480,
  slot: "19 Nov 2026 · AM",
  deadline: "2 hrs 14 min left",
  buyer: { lga: "Ebonyi", phone: "+234 802 XXX XXXX" },
  driver: { name: "Chukwuemeka Eze", phone: "+234 803 XXX XXXX", plate: "KLA 234 EBY" },
};

export default function SellerOrderDetailPage() {
  const isNew      = ORDER.status === "placed";
  const inProgress = ORDER.status === "accepted" || ORDER.status === "on_way";
  const isDelivered = ORDER.status === "delivered";
  const isDone     = ORDER.status === "done";
  const isDisputed = ORDER.status === "disputed";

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
          {isNew      && <span className="badge-orange">New · {ORDER.deadline}</span>}
          {ORDER.status === "accepted" && <span className="badge-blue">Accepted</span>}
          {ORDER.status === "on_way"   && <span className="badge-blue">On the way</span>}
          {isDone     && <span className="badge-green">Completed</span>}
          {isDisputed && <span className="badge-red">Disputed</span>}
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-28">
        <div className="page-wrapper max-w-sm mx-auto space-y-5">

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
              <p className="text-sm font-semibold text-ink">This order is under dispute. Payment is held.</p>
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
                  <span className="text-ink-400">5T × {ORDER.loads5t} loads</span>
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
                <span className="font-semibold text-ink">−{fmt(ORDER.commission)}</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-ink-100">
                <span className="flex items-center gap-1.5 font-semibold text-ink"><Shield size={12} className="text-river" />Your payout</span>
                <span className="font-black text-success">{fmt(ORDER.payout)}</span>
              </div>
            </div>
          </div>

          {/* Buyer */}
          <div className="card p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-cream rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-black text-river">B</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-ink">Buyer</p>
              <p className="text-xs text-ink-400 mt-0.5">{ORDER.buyer.lga}</p>
            </div>
            <a href={`tel:${ORDER.buyer.phone}`} className="flex items-center gap-1 text-sm font-semibold text-river hover:underline">
              <Phone size={13} />Call
            </a>
          </div>

          {/* Driver (once assigned) */}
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
                <Phone size={13} />Call
              </a>
            </div>
          )}

          {isDone && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-50 border border-green-200">
              <CheckCircle2 size={16} className="text-success flex-shrink-0" />
              <p className="text-sm font-bold text-ink">Payout of {fmt(ORDER.payout)} has been released.</p>
            </div>
          )}

        </div>
      </main>

      {isNew && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
          <div className="page-wrapper max-w-sm mx-auto flex gap-3">
            <button className="flex-1 h-12 flex items-center justify-center gap-2 border-2 border-danger text-danger font-semibold rounded-2xl hover:bg-red-50 transition-fast text-sm">
              <XCircle size={16} />Decline
            </button>
            <button className="flex-1 h-12 flex items-center justify-center gap-2 bg-river text-white font-semibold rounded-2xl hover:bg-river-700 transition-fast text-sm">
              <CheckCircle2 size={16} />Accept order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
