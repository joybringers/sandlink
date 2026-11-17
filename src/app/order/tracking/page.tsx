import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2, Clock, Phone, Truck,
  MessageSquare, ChevronRight, Shield, User
} from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";
import { OrderSteps } from "@/components/ui/OrderSteps";

export const metadata: Metadata = { title: "Your order" };

const ORDER_DETAILS = [
  { label: "Seller",        value: "Obinna Sand Supplies" },
  { label: "Sand",          value: "Sharp Sand · 1 load · 5 tonne truck" },
  { label: "Delivery slot", value: "Wed 19 Nov · Morning (8:00 – 12:00)" },
  { label: "To",            value: "Kpirikpiri, Abakaliki" },
  { label: "Payment",       value: "₦21,000 (card)" },
];

const DELIVERY_CODE = ["7", "2", "4", "9"];

export default function TrackingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar title="My order" />

      <main className="flex-1 px-4 py-6 pb-24">
        <div className="page-wrapper max-w-sm mx-auto space-y-5">

          {/* Order placed banner */}
          <div
            className="rounded-3xl p-6 text-center"
            style={{ background: "linear-gradient(135deg, #154880, #0D3362)" }}
          >
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={32} className="text-white" />
            </div>
            <h1 className="text-xl font-bold text-white mb-1">Order placed!</h1>
            <p className="text-river-200 text-base">
              Your payment of {"₦"}21,000 is held safely.
            </p>
            <div className="mt-4 bg-white/10 rounded-2xl px-4 py-2 inline-block">
              <p className="text-xs text-river-200">Order number</p>
              <p className="text-lg font-bold text-white tracking-widest">#SL-2026-00847</p>
            </div>
          </div>

          {/* Step tracker */}
          <div className="card p-5">
            <p className="text-xs text-ink-400 font-medium uppercase tracking-wide mb-4">
              Order progress
            </p>
            <OrderSteps current="placed" />

            <div className="mt-5 p-4 bg-orange-50 rounded-2xl">
              <div className="flex items-center gap-2 text-orange-800 font-semibold mb-1">
                <Clock size={16} />
                Waiting for seller to accept
              </div>
              <p className="text-sm text-orange-700">
                Obinna Sand Supplies has 2 hours to accept your order.
                If they do not respond, we will cancel and refund you in full.
              </p>
            </div>
          </div>

          {/* Order details */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-lg font-bold text-ink">Order details</h2>
            </div>
            <div className="px-5 py-4 space-y-3 text-base">
              {ORDER_DETAILS.map((r) => (
                <div key={r.label} className="flex gap-4">
                  <span className="w-28 text-ink-400 flex-shrink-0">{r.label}</span>
                  <span className="font-medium text-ink">{r.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery code */}
          <div className="card p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-river-50 flex items-center justify-center">
                <Shield size={20} className="text-river" />
              </div>
              <div>
                <p className="text-base font-bold text-ink">Your delivery code</p>
                <p className="text-sm text-ink-500">Share this with the driver on arrival</p>
              </div>
            </div>
            <div className="flex justify-center gap-3">
              {DELIVERY_CODE.map((d, i) => (
                <div
                  key={i}
                  className="w-14 h-14 rounded-2xl bg-river-50 border-2 border-river-100
                             flex items-center justify-center text-2xl font-bold text-river"
                >
                  {d}
                </div>
              ))}
            </div>
            <p className="text-xs text-ink-400 text-center mt-3">
              We also sent this code to your phone by SMS.
              The driver will enter it to mark the sand delivered.
            </p>
          </div>

          {/* Driver info (shown after accepted) */}
          <div className="card p-5 opacity-50 pointer-events-none">
            <p className="text-xs text-ink-400 font-medium uppercase tracking-wide mb-3">
              Driver (shown after seller accepts)
            </p>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-sand-100 flex items-center justify-center">
                <User size={28} className="text-sand-600" />
              </div>
              <div className="flex-1">
                <p className="text-base font-bold text-ink">Driver name</p>
                <p className="text-sm text-ink-500">Truck: plate number</p>
              </div>
              <button className="h-11 w-11 rounded-xl bg-river-50 flex items-center justify-center">
                <Phone size={18} className="text-river" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button className="btn-secondary">
              <MessageSquare size={18} />
              Problem with this order
            </button>

            <div className="card p-4 flex items-center justify-between cursor-pointer hover:shadow-card-hover transition-all">
              <div className="flex items-center gap-3">
                <Truck size={18} className="text-ink-400" />
                <span className="text-base font-medium text-ink">Cancel order</span>
              </div>
              <ChevronRight size={16} className="text-ink-300" />
            </div>
          </div>

          {/* Help */}
          <div className="text-center pt-2">
            <Link href="/help" className="text-river text-base font-semibold hover:underline inline-flex items-center gap-1.5">
              Help &amp; call us
              <ChevronRight size={16} />
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}
