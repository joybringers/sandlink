import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Package, Truck, Shield, ChevronRight } from "lucide-react";
import BuyerNav from "@/components/BuyerNav";

export const metadata: Metadata = { title: "Order confirmed" };

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

const ORDER = { id: "SL-2026-00835", sand: "Sharp Sand", loads: "2 × 5T", slot: "19 Nov · AM", total: 42000 };

const NEXT_STEPS = [
  { Icon: Package,       label: "Seller notified",        sub: "They have 2 hours to accept your order." },
  { Icon: Truck,         label: "Driver assigned",         sub: "A driver will be matched once accepted." },
  { Icon: CheckCircle2,  label: "Confirm on delivery",     sub: "Use your 4-digit SMS code to confirm and release payment." },
];

export default function OrderConfirmPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* River header */}
      <div className="bg-river px-4 pt-14 pb-10">
        <div className="page-wrapper mx-auto text-center">
          <div className="w-16 h-16 bg-white/15 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Order placed</h1>
          <p className="text-river-100 mt-2 text-sm">Reference: <span className="text-white font-bold">{ORDER.id}</span></p>
        </div>
      </div>

      <main className="flex-1 px-4 py-7 pb-16">
        <div className="page-wrapper mx-auto space-y-6">

          {/* Summary */}
          <div className="card p-5">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-3">Order summary</p>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-2"><span className="text-ink-400">Sand</span><span className="font-semibold text-ink">{ORDER.sand}</span></div>
              <div className="flex justify-between gap-2"><span className="text-ink-400">Quantity</span><span className="font-semibold text-ink">{ORDER.loads}</span></div>
              <div className="flex justify-between gap-2"><span className="text-ink-400">Delivery slot</span><span className="font-semibold text-ink">{ORDER.slot}</span></div>
            </div>
            <div className="mt-4 pt-4 border-t border-ink-100 flex justify-between items-center">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-ink"><Shield size={12} className="text-river" />Total (escrow)</span>
              <span className="text-lg font-black text-river">{fmt(ORDER.total)}</span>
            </div>
          </div>

          {/* What happens next */}
          <div>
            <h2 className="text-base font-bold text-ink mb-4">What happens next</h2>
            <div className="space-y-3">
              {NEXT_STEPS.map(({ Icon, label, sub }, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white border border-ink-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-river" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">{label}</p>
                    <p className="text-xs text-ink-400 mt-0.5 leading-relaxed">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="space-y-3">
            <Link href="/order/tracking" className="btn-primary w-full inline-flex">
              Track order
              <ChevronRight size={16} className="ml-auto" />
            </Link>
            <Link href="/" className="w-full h-12 flex items-center justify-center border border-ink-200 text-ink-600 font-semibold rounded-2xl hover:bg-ink-50 transition-fast text-sm">
              Browse more sand
            </Link>
          </div>

        </div>
      </main>

      <BuyerNav active="orders" />
    </div>
  );
}
