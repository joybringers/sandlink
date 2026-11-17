import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ArrowRight, Shield, Info, Mountain, Minus, Plus } from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "Your order" };

const TRUCK_SIZES = [
  { label: "5 tonnes", price: 18500, selected: true },
  { label: "10 tonnes", price: 32000, selected: false },
];

const DELIVERY_SLOTS = [
  "Wednesday 19 Nov · Morning (8:00 – 12:00)",
  "Wednesday 19 Nov · Afternoon (12:00 – 17:00)",
  "Thursday 20 Nov · Morning (8:00 – 12:00)",
  "Thursday 20 Nov · Afternoon (12:00 – 17:00)",
  "Friday 21 Nov · Morning (8:00 – 12:00)",
];

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar
        back={{ href: "/order/listing/1" }}
        step={{ current: 1, total: 3 }}
      />

      <main className="flex-1 px-4 py-6 pb-32">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          <div>
            <h1 className="text-2xl font-bold text-ink">Your order</h1>
            <p className="text-ink-600 mt-1">Choose your sand, truck size and number of loads.</p>
          </div>

          {/* Sand type */}
          <div>
            <label className="input-label">Sand type</label>
            <div className="card p-4 flex items-center gap-3 cursor-pointer hover:shadow-card-hover transition-all">
              <div className="w-10 h-10 rounded-xl sand-placeholder flex items-center justify-center">
                <Mountain size={22} className="text-sand-600 opacity-70" />
              </div>
              <div className="flex-1">
                <p className="text-base font-semibold text-ink">Sharp Sand</p>
                <p className="text-sm text-ink-500">Good for concrete and blocks</p>
              </div>
            </div>
          </div>

          {/* Truck size */}
          <div>
            <label className="input-label">Truck size</label>
            <div className="grid grid-cols-2 gap-3">
              {TRUCK_SIZES.map((t) => (
                <button
                  key={t.label}
                  className={`card p-4 text-left transition-all ${
                    t.selected
                      ? "ring-2 ring-river bg-river-50"
                      : "hover:shadow-card-hover"
                  }`}
                >
                  <p className="text-base font-bold text-ink">{t.label}</p>
                  <p className="text-lg font-bold text-river mt-1">{fmt(t.price)}</p>
                  <p className="text-xs text-ink-400 mt-0.5">per load</p>
                </button>
              ))}
            </div>
          </div>

          {/* Number of loads */}
          <div>
            <label htmlFor="loads" className="input-label">
              Number of loads
            </label>
            <div className="flex items-center gap-4">
              <button
                className="w-14 h-14 rounded-2xl bg-white border-2 border-ink-200 text-ink hover:border-river transition-fast flex items-center justify-center"
                aria-label="Remove one load"
              >
                <Minus size={22} />
              </button>
              <input
                id="loads"
                type="number"
                min={1}
                defaultValue={1}
                className="flex-1 h-14 text-center text-xl font-bold bg-white border-2 border-river rounded-xl text-ink"
                aria-label="Number of loads"
              />
              <button
                className="w-14 h-14 rounded-2xl bg-white border-2 border-ink-200 text-ink hover:border-river transition-fast flex items-center justify-center"
                aria-label="Add one load"
              >
                <Plus size={22} />
              </button>
            </div>
            <p className="text-sm text-ink-400 mt-2">
              Minimum 1 load &middot; 1 load = 1 truck trip
            </p>
          </div>

          {/* Delivery slot */}
          <div>
            <label className="input-label">
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                Delivery date and slot
              </span>
            </label>
            <select className="input text-ink bg-white appearance-none" defaultValue="">
              <option value="" disabled>Choose a day...</option>
              <optgroup label="This week">
                {DELIVERY_SLOTS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </optgroup>
            </select>
            <div className="mt-2 flex items-center gap-1.5 text-sm text-ink-400">
              <Info size={14} />
              <span>Daytime delivery only. No night deliveries (legal requirement).</span>
            </div>
          </div>

          {/* Price summary */}
          <div className="card p-5 space-y-3">
            <h2 className="text-lg font-bold text-ink">Your total</h2>
            <div className="space-y-2 text-base">
              <div className="flex justify-between text-ink-600">
                <span>1 &times; 5 tonne load (Sharp Sand)</span>
                <span>{fmt(18500)}</span>
              </div>
              <div className="flex justify-between text-ink-600">
                <span>Delivery to Abakaliki</span>
                <span>{fmt(2500)}</span>
              </div>
              <div className="h-px bg-ink-200 my-1" />
              <div className="flex justify-between font-bold text-ink text-lg">
                <span>Total</span>
                <span>{fmt(21000)}</span>
              </div>
            </div>
            <div className="flex items-start gap-2 bg-river-50 rounded-xl p-3 mt-2">
              <Shield size={16} className="text-river mt-0.5 flex-shrink-0" />
              <p className="text-sm text-river-700">
                Your payment is held safely until your sand arrives. No sand, full refund.
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* Sticky CTA */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-6 pt-4"
        style={{ background: "linear-gradient(to top, rgba(251,246,236,1) 0%, rgba(251,246,236,0) 100%)" }}
      >
        <div className="page-wrapper max-w-sm mx-auto">
          <Link href="/order/address" className="btn-primary">
            Next: Delivery address
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
