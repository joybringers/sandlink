import type { Metadata } from "next";
import Link from "next/link";
import {
  Truck, Package, CheckCircle2, Wallet, User,
  MapPin, Clock, ChevronRight, Bell, AlertCircle
} from "lucide-react";

export const metadata: Metadata = { title: "Driver dashboard" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const ACTIVE_JOB = {
  orderId: "SL-2026-00847",
  sand: "Sharp Sand · 1×5T",
  pickup: "Obinna Sand Supplies, Ogoja Rd, Abakaliki",
  dropoff: "14 Station Rd, GRA, Abakaliki",
  lga: "Abakaliki",
  earnings: 1400,
  status: "on_way" as const,
  statusLabel: "En route to buyer",
  buyer: "Nnamdi Ezenwachi",
  buyerPhone: "+234 802 XXX XXXX",
};

const AVAILABLE_JOBS: {
  orderId: string;
  sand: string;
  pickup: string;
  dropoff: string;
  lga: string;
  earnings: number;
  slot: string;
}[] = [
  {
    orderId: "SL-2026-00849",
    sand: "Plaster Sand · 1×5T",
    pickup: "Nwosu Building Materials, Ogoja Rd",
    dropoff: "Enugu Rd, Abakaliki",
    lga: "Abakaliki",
    earnings: 1400,
    slot: "Wed 19 Nov · AM",
  },
];

export default function DriverDashboardPage() {
  const isOnline = true;
  const hasActiveJob = true;

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* River header */}
      <header className="bg-river px-4 pt-10 pb-6">
        <div className="page-wrapper max-w-2xl mx-auto flex items-start justify-between gap-3">
          <div>
            <p className="text-river-100 text-xs font-semibold uppercase tracking-wider">Driver</p>
            <h1 className="text-white text-xl font-bold mt-0.5">Chukwuemeka Eze</h1>
            <div className="flex items-center gap-2 mt-2">
              <div className={`w-2 h-2 rounded-full ${isOnline ? "bg-green-400" : "bg-ink-300"}`} />
              <span className="text-sm text-river-100 font-semibold">
                {isOnline ? "Online" : "Offline"}
              </span>
            </div>
          </div>
          <Link href="/notifications" className="mt-1">
            <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center">
              <Bell size={18} className="text-white" />
            </div>
          </Link>
        </div>

        {/* Today stats */}
        <div className="page-wrapper max-w-2xl mx-auto mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "Today",        value: "2",        sub: "deliveries" },
            { label: "Today",        value: fmt(2800),  sub: "earnings" },
            { label: "This month",   value: fmt(14000), sub: "earnings" },
          ].map((s, i) => (
            <div key={i} className="bg-white/10 rounded-xl p-3 text-center">
              <p className="text-white font-bold text-sm leading-tight">{s.value}</p>
              <p className="text-river-200 text-xs mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28 space-y-5">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {/* Active job */}
          {hasActiveJob && (
            <section>
              <h2 className="text-base font-bold text-ink mb-3">Active delivery</h2>
              <Link
                href={`/driver/delivery/${ACTIVE_JOB.orderId}`}
                className="card-hover block p-5"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Truck size={18} className="text-river" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-ink">{ACTIVE_JOB.orderId}</p>
                      <span className="badge-blue">{ACTIVE_JOB.statusLabel}</span>
                    </div>
                    <p className="text-sm text-ink-500 mt-0.5">{ACTIVE_JOB.sand}</p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 mt-0.5 flex-shrink-0 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-river" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-400">Pick up from</p>
                      <p className="text-sm font-semibold text-ink">{ACTIVE_JOB.pickup}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin size={16} className="text-danger flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-ink-400">Deliver to</p>
                      <p className="text-sm font-semibold text-ink">{ACTIVE_JOB.dropoff}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-ink-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-ink-400">Your earnings</p>
                    <p className="text-base font-bold text-success">{fmt(ACTIVE_JOB.earnings)}</p>
                  </div>
                  <ChevronRight size={15} className="text-ink-300" />
                </div>
              </Link>
            </section>
          )}

          {/* Available jobs */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-ink">Available jobs</h2>
              <span className="badge-blue">{AVAILABLE_JOBS.length} new</span>
            </div>

            {AVAILABLE_JOBS.length === 0 ? (
              <div className="card p-8 text-center">
                <Package size={26} className="text-ink-200 mx-auto mb-3" />
                <p className="text-sm font-semibold text-ink">No jobs available</p>
                <p className="text-xs text-ink-400 mt-1">New jobs will appear here when sellers confirm orders.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {AVAILABLE_JOBS.map((j) => (
                  <div key={j.orderId} className="card p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Package size={18} className="text-ink-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-ink">{j.orderId}</p>
                        <p className="text-sm text-ink-500 mt-0.5">{j.sand}</p>
                        <div className="flex items-center gap-1.5 mt-0.5 text-xs text-ink-400">
                          <Clock size={11} />
                          <span>{j.slot}</span>
                          <span>·</span>
                          <span>{j.lga}</span>
                        </div>
                      </div>
                      <p className="text-base font-bold text-success flex-shrink-0">{fmt(j.earnings)}</p>
                    </div>
                    <div className="space-y-1.5 mb-4">
                      <div className="flex items-start gap-2">
                        <div className="w-4 mt-1 flex-shrink-0 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-river" />
                        </div>
                        <p className="text-xs text-ink-600">{j.pickup}</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin size={12} className="text-danger flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-ink-600">{j.dropoff}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button className="flex-1 h-10 border border-ink-200 text-ink-600 font-semibold rounded-xl text-sm hover:bg-ink-50 transition-fast">
                        Decline
                      </button>
                      <button className="flex-1 h-10 bg-river text-white font-semibold rounded-xl text-sm hover:bg-river-700 transition-fast">
                        Accept job
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Offline warning */}
          {!isOnline && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-ink-50 border border-ink-200">
              <AlertCircle size={18} className="text-ink-400 flex-shrink-0" />
              <p className="text-sm text-ink-600">You are offline. Toggle online above to receive new delivery jobs.</p>
            </div>
          )}

        </div>
      </main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60">
        <div className="page-wrapper max-w-2xl mx-auto flex">
          {[
            { href: "/driver/dashboard",   Icon: Truck,         label: "Home",      active: true  },
            { href: "/driver/delivery/active", Icon: Package,   label: "Delivery",  active: false },
            { href: "/driver/deliveries",  Icon: CheckCircle2,  label: "History",   active: false },
            { href: "/driver/earnings",    Icon: Wallet,        label: "Earnings",  active: false },
            { href: "/driver/account",     Icon: User,          label: "Account",   active: false },
          ].map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-fast ${
                n.active ? "text-river" : "text-ink-400 hover:text-ink-600"
              }`}
            >
              <n.Icon size={22} strokeWidth={n.active ? 2.5 : 2} />
              {n.label}
            </Link>
          ))}
        </div>
      </nav>

    </div>
  );
}
