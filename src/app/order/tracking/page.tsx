import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2, Clock, Phone, Truck,
  MessageSquare, ChevronRight, Shield, User, AlertTriangle
} from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";
import { OrderSteps } from "@/components/ui/OrderSteps";

export const metadata: Metadata = { title: "Your order" };

function fmt(n: number) { return "\u20A6" + n.toLocaleString("en-NG"); }

const ORDER = {
  id: "SL-2026-00847",
  status: "placed" as const,
  seller: "Obinna Sand Supplies",
  sand: "Sharp Sand \u00B7 1 load \u00B7 5T truck",
  slot: "Wed 19 Nov \u00B7 Morning (8:00 \u2013 12:00)",
  address: "Kpirikpiri, Abakaliki",
  total: 21000,
  code: ["7", "2", "4", "9"],
  driver: null as null | { name: string; phone: string; plate: string },
};

export default function TrackingPage() {
  const isWaiting = ORDER.status === "placed";

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar title="My order" back={{ href: "/orders", label: "Orders" }} />

      <main className="flex-1 py-6 pb-24">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {/* Hero banner */}
          <div
            className="rounded-3xl p-6 text-center"
            style={{ background: "linear-gradient(135deg, #154880, #0D3362)" }}
          >
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={32} className="text-white" />
            </div>
            <h1 className="text-xl font-bold text-white mb-1">Order placed!</h1>
            <p className="text-river-200 text-sm">
              Your payment of {fmt(ORDER.total)} is held safely in escrow.
            </p>
            <div className="mt-4 bg-white/10 rounded-2xl px-4 py-2 inline-block">
              <p className="text-xs text-river-200 mb-0.5">Order number</p>
              <p className="text-lg font-bold text-white tracking-widest">#{ORDER.id}</p>
            </div>
          </div>

          {/* Step tracker */}
          <div className="card p-5">
            <p className="text-xs text-ink-400 font-semibold uppercase tracking-wider mb-4">
              Order progress
            </p>
            <OrderSteps current={ORDER.status} />

            {isWaiting && (
              <div className="mt-5 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <div className="flex items-center gap-2 text-amber-700 font-semibold text-sm mb-1">
                  <Clock size={15} />
                  Waiting for seller to accept
                </div>
                <p className="text-xs text-amber-700 leading-relaxed">
                  {ORDER.seller} has 2 hours to accept your order.
                  If they do not respond, we will cancel and refund you in full.
                </p>
              </div>
            )}
          </div>

          {/* Order details */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Order details</h2>
            </div>
            <div className="px-5 py-4 space-y-3">
              {[
                { label: "Seller",        value: ORDER.seller },
                { label: "Sand",          value: ORDER.sand },
                { label: "Delivery slot", value: ORDER.slot },
                { label: "Address",       value: ORDER.address },
                { label: "Total paid",    value: fmt(ORDER.total) },
              ].map((r) => (
                <div key={r.label} className="flex gap-3">
                  <span className="w-24 text-xs text-ink-400 uppercase tracking-wide font-semibold flex-shrink-0 mt-0.5">{r.label}</span>
                  <span className="text-sm font-semibold text-ink">{r.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery code */}
          <div className="card p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-river-50 flex items-center justify-center flex-shrink-0">
                <Shield size={20} className="text-river" />
              </div>
              <div>
                <p className="text-sm font-bold text-ink">Your delivery code</p>
                <p className="text-xs text-ink-500 mt-0.5">Give this to the driver when sand arrives</p>
              </div>
            </div>
            <div className="flex justify-center gap-3">
              {ORDER.code.map((d, i) => (
                <div
                  key={i}
                  className="w-14 h-14 rounded-2xl bg-river-50 border-2 border-river-200 flex items-center justify-center text-2xl font-black text-river select-none"
                >
                  {d}
                </div>
              ))}
            </div>
            <p className="text-xs text-ink-400 text-center mt-3 leading-relaxed">
              We also sent this code to your phone by SMS.
              The driver will enter it to confirm delivery and release your payment.
            </p>
          </div>

          {/* Driver info */}
          <div className={`card p-5 ${ORDER.driver ? "" : "opacity-50"}`}>
            <p className="text-xs text-ink-400 font-semibold uppercase tracking-wider mb-3">
              {ORDER.driver ? "Your driver" : "Driver (assigned after seller accepts)"}
            </p>
            {ORDER.driver ? (
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-river-50 flex items-center justify-center flex-shrink-0">
                  <Truck size={22} className="text-river" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-ink">{ORDER.driver.name}</p>
                  <p className="text-xs text-ink-400 mt-0.5">{ORDER.driver.plate}</p>
                </div>
                <a href={`tel:${ORDER.driver.phone}`} className="w-10 h-10 rounded-xl bg-river-50 flex items-center justify-center">
                  <Phone size={18} className="text-river" />
                </a>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-ink-50 flex items-center justify-center flex-shrink-0">
                  <User size={22} className="text-ink-300" />
                </div>
                <div>
                  <p className="text-sm text-ink-400">Not yet assigned</p>
                </div>
              </div>
            )}
          </div>

          {/* Problem / cancel */}
          <div className="space-y-3">
            <Link
              href="/order/dispute"
              className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-ink-200 hover:bg-ink-50 transition-fast"
            >
              <MessageSquare size={18} className="text-ink-500 flex-shrink-0" />
              <span className="text-sm font-semibold text-ink flex-1">Report a problem</span>
              <ChevronRight size={15} className="text-ink-300" />
            </Link>

            {isWaiting && (
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-ink-50 border border-ink-100">
                <AlertTriangle size={14} className="text-ink-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-ink-500 leading-relaxed">
                  You can cancel for free while the seller has not yet accepted.
                  After acceptance, a cancellation fee may apply.{" "}
                  <Link href="/help" className="text-river font-semibold hover:underline">Learn more</Link>
                </p>
              </div>
            )}
          </div>

          <div className="text-center pt-2">
            <Link href="/help" className="text-river text-sm font-semibold hover:underline inline-flex items-center gap-1.5">
              Help and call us
              <ChevronRight size={15} />
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}