import type { Metadata } from "next";
import Link from "next/link";
import {
  Truck, MapPin, Phone, ChevronRight, Clock,
  CheckCircle2, Package, User, LogOut, AlertCircle
} from "lucide-react";
import { OrderSteps } from "@/components/ui/OrderSteps";

export const metadata: Metadata = { title: "Driver dashboard" };

const ACTIVE_DELIVERY = {
  orderId: "SL-2026-00847",
  sand: "Sharp Sand",
  buyer: "Nnamdi Ezenwachi",
  buyerPhone: "+234 807 XXX XXXX",
  address: "Kpirikpiri, Abakaliki — opposite the market, blue gate",
  slot: "Morning · 08:00–12:00",
  loads: 1,
  truckSize: "5T",
};

const PAST_DELIVERIES = [
  { id: "SL-2026-00799", sand: "Plaster Sand", buyer: "Chukwuemeka Sand", date: "14 Nov", status: "done" },
  { id: "SL-2026-00744", sand: "Sharp Sand",   buyer: "Obinna Sand",      date: "05 Nov", status: "done" },
  { id: "SL-2026-00681", sand: "Filling Sand", buyer: "Nwosu Building",   date: "28 Oct", status: "done" },
];

export default function DriverDashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Header */}
      <header className="bg-river px-4 pt-10 pb-6">
        <div className="page-wrapper max-w-sm mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-river-100 text-sm font-medium">Good morning</p>
              <h1 className="text-white text-2xl font-bold mt-0.5">Emmanuel Nworie</h1>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-river-700 flex items-center justify-center">
              <Truck size={22} className="text-white" />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { label: "Today", value: "1" },
              { label: "This week", value: "4" },
              { label: "This month", value: "19" },
            ].map((s) => (
              <div key={s.label} className="bg-river-700/60 rounded-2xl p-3 text-center">
                <p className="text-white text-xl font-bold">{s.value}</p>
                <p className="text-river-200 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-24">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          {/* Active delivery */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-3">Active delivery</h2>
            <div className="card overflow-hidden">
              <div className="bg-river-50 px-5 py-3 border-b border-river-100">
                <OrderSteps current="on_way" />
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Package size={18} className="text-river" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-400">{ACTIVE_DELIVERY.orderId}</p>
                    <p className="text-base font-bold text-ink">
                      {ACTIVE_DELIVERY.sand} · {ACTIVE_DELIVERY.loads} &times; {ACTIVE_DELIVERY.truckSize}
                    </p>
                    <p className="text-sm text-ink-500 mt-0.5">{ACTIVE_DELIVERY.slot}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-ink-400" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-400">Drop-off</p>
                    <p className="text-base font-semibold text-ink">{ACTIVE_DELIVERY.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <User size={18} className="text-ink-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-ink-400">Buyer</p>
                    <p className="text-base font-semibold text-ink">{ACTIVE_DELIVERY.buyer}</p>
                  </div>
                  <a
                    href={`tel:${ACTIVE_DELIVERY.buyerPhone}`}
                    className="flex items-center gap-1.5 text-sm font-semibold text-river hover:underline"
                  >
                    <Phone size={14} />
                    Call
                  </a>
                </div>

                <Link href="/driver/delivery" className="btn-primary w-full">
                  <Truck size={18} />
                  Continue delivery
                  <ChevronRight size={16} className="ml-auto" />
                </Link>
              </div>
            </div>
          </section>

          {/* Notice */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertCircle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-800">Delivery window closes at 17:00</p>
              <p className="text-sm text-amber-700">
                If you cannot deliver today, call the operations line before 15:00.
              </p>
            </div>
          </div>

          {/* Past deliveries */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-3">Recent deliveries</h2>
            <div className="card divide-y divide-ink-100">
              {PAST_DELIVERIES.map((d) => (
                <div key={d.id} className="px-5 py-4 flex items-center gap-3">
                  <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={16} className="text-success" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-ink">{d.id}</p>
                    <p className="text-xs text-ink-400">{d.sand} · {d.date}</p>
                  </div>
                  <span className="badge-green text-xs">Done</span>
                </div>
              ))}
            </div>
          </section>

          {/* Account links */}
          <div className="card divide-y divide-ink-100">
            {[
              { href: "/help",    label: "Help & support",  Icon: Phone },
              { href: "/sign-in", label: "Sign out",        Icon: LogOut },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="flex items-center gap-3 px-5 py-4 hover:bg-ink-50 transition-fast"
              >
                <l.Icon size={16} className="text-ink-400" />
                <span className="text-base font-semibold text-ink flex-1">{l.label}</span>
                <ChevronRight size={14} className="text-ink-300" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 justify-center">
            <Clock size={14} className="text-ink-300" />
            <p className="text-xs text-ink-400 text-center">
              Deliveries are daytime only · 08:00 – 17:00
            </p>
          </div>

        </div>
      </main>

    </div>
  );
}
