import type { Metadata } from "next";
import Link from "next/link";
import {
  TrendingUp, Package, Clock, AlertTriangle,
  CheckCircle2, ChevronRight, Plus, Truck,
  LayoutDashboard, List, Wallet, User, Bell
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Seller dashboard" };

const PENDING_ORDERS = [
  {
    id: "SL-2026-00847",
    buyer: "Buyer in Abakaliki",
    sand: "Sharp Sand - 1 load - 5T",
    slot: "Wed 19 Nov - Morning",
    total: 21000,
    fee: 1260,
    net: 19740,
    timeLeft: "1h 42m",
  },
  {
    id: "SL-2026-00831",
    buyer: "Buyer in Izzi",
    sand: "Sharp Sand - 2 loads - 5T",
    slot: "Thu 20 Nov - Afternoon",
    total: 38000,
    fee: 2280,
    net: 35720,
    timeLeft: "3h 10m",
  },
];

const ACTIVE_DELIVERIES = [
  {
    id: "SL-2026-00812",
    buyer: "Buyer in Ikwo",
    sand: "Plaster Sand - 1 load - 10T",
    driver: "Nnamdi O.",
    statusLabel: "On the way",
    deliveryCode: "7294",
  },
];

const LISTINGS = [
  { id: "1", name: "Sharp Sand (Quarry)", price: 18500, stock: "Available", orders: 142 },
  { id: "2", name: "Plaster Sand", price: 14000, stock: "Available", orders: 54 },
  { id: "3", name: "Filling Sand", price: null, stock: "On request", orders: 23 },
];

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const NAV = [
  { href: "/seller/dashboard", label: "Dashboard", Icon: LayoutDashboard, active: true },
  { href: "/seller/orders", label: "Orders", Icon: Package, active: false },
  { href: "/seller/listings", label: "Listings", Icon: List, active: false },
  { href: "/seller/payouts", label: "Payouts", Icon: Wallet, active: false },
  { href: "/seller/account", label: "Account", Icon: User, active: false },
];

export default function SellerDashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream pb-24">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-ink-200/30">
        <div className="page-wrapper flex items-center justify-between h-16">
          <Logo size="sm" />
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-ink-500 hidden sm:block">
              Obinna Sand Supplies
            </span>
            <button
              className="h-10 w-10 flex items-center justify-center rounded-xl hover:bg-ink-100 transition-fast relative"
              aria-label="Notifications"
            >
              <Bell size={20} className="text-ink-600" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-river" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6">
        <div className="page-wrapper space-y-6">

          {/* Greeting */}
          <div>
            <h1 className="text-2xl font-bold text-ink">Good morning, Obinna</h1>
            <p className="text-ink-500 text-sm mt-1">Monday 17 Nov &mdash; You have 2 orders waiting</p>
          </div>

          {/* Document expiry warning */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertTriangle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-800">Document expires soon</p>
              <p className="text-sm text-amber-700 mt-0.5">
                Your business licence expires in 14 days.{" "}
                <Link href="/seller/documents" className="font-semibold underline">
                  Update now
                </Link>
              </p>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "This month", value: fmt(312500), Icon: TrendingUp, color: "text-river" },
              { label: "Orders done", value: "23", Icon: CheckCircle2, color: "text-success" },
              { label: "Pending", value: "2", Icon: Clock, color: "text-amber-600" },
              { label: "Active loads", value: "1", Icon: Truck, color: "text-river" },
            ].map((s) => (
              <div key={s.label} className="card p-4">
                <div className="flex items-center gap-2 mb-2">
                  <s.Icon size={18} className={s.color} />
                  <span className="text-xs text-ink-400 font-medium">{s.label}</span>
                </div>
                <p className="text-xl font-bold text-ink">{s.value}</p>
              </div>
            ))}
          </div>

          {/* New orders */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-ink">New orders</h2>
              <span className="badge-orange">{PENDING_ORDERS.length} waiting</span>
            </div>
            <div className="space-y-3">
              {PENDING_ORDERS.map((o) => (
                <div key={o.id} className="card p-4">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <p className="text-sm font-bold text-ink">{o.id}</p>
                      <p className="text-sm text-ink-500 mt-0.5">{o.buyer}</p>
                    </div>
                    <span className="badge-blue text-xs">{o.timeLeft} left</span>
                  </div>
                  <p className="text-sm text-ink-600 mb-1">{o.sand}</p>
                  <p className="text-sm text-ink-400 mb-3">{o.slot}</p>
                  <div className="flex items-center gap-3 p-3 bg-ink-50 rounded-xl mb-4 text-sm">
                    <div>
                      <p className="text-xs text-ink-400">Total</p>
                      <p className="font-bold text-ink">{fmt(o.total)}</p>
                    </div>
                    <div className="w-px h-8 bg-ink-200" />
                    <div>
                      <p className="text-xs text-ink-400">Platform fee (6%)</p>
                      <p className="font-semibold text-ink-600">-{fmt(o.fee)}</p>
                    </div>
                    <div className="w-px h-8 bg-ink-200" />
                    <div>
                      <p className="text-xs text-ink-400">Your payout</p>
                      <p className="font-bold text-river">{fmt(o.net)}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 h-11 bg-river text-white font-semibold rounded-xl text-sm hover:bg-river-800 transition-fast">
                      Accept order
                    </button>
                    <button className="flex-1 h-11 border border-ink-200 text-ink-600 font-semibold rounded-xl text-sm hover:bg-ink-50 transition-fast">
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Active deliveries */}
          {ACTIVE_DELIVERIES.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-ink mb-3">Active deliveries</h2>
              <div className="space-y-3">
                {ACTIVE_DELIVERIES.map((d) => (
                  <div key={d.id} className="card p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <p className="text-sm font-bold text-ink">{d.id}</p>
                      <span className="badge-blue">{d.statusLabel}</span>
                    </div>
                    <p className="text-sm text-ink-600 mb-1">{d.sand}</p>
                    <p className="text-sm text-ink-400 mb-3">Driver: {d.driver}</p>
                    <div className="flex items-center gap-2 p-3 bg-river-50 rounded-xl">
                      <span className="text-xs text-river-700 font-medium">Delivery code (share with driver):</span>
                      <span className="font-bold text-river text-lg tracking-widest ml-auto">{d.deliveryCode}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* My listings */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-ink">My listings</h2>
              <Link
                href="/seller/listings/new"
                className="flex items-center gap-1.5 text-sm font-semibold text-river"
              >
                <Plus size={16} />
                Add
              </Link>
            </div>
            <div className="card divide-y divide-ink-100">
              {LISTINGS.map((l) => (
                <Link
                  key={l.id}
                  href={`/seller/listings/${l.id}`}
                  className="flex items-center gap-3 p-4 hover:bg-ink-50 transition-fast"
                >
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-ink">{l.name}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{l.orders} orders done</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-ink">
                      {l.price ? fmt(l.price) : "On request"}
                    </p>
                    <p className={`text-xs mt-0.5 font-medium ${l.stock === "Available" ? "text-success" : "text-ink-400"}`}>
                      {l.stock}
                    </p>
                  </div>
                  <ChevronRight size={16} className="text-ink-300" />
                </Link>
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* Bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-ink-200/60 z-50">
        <div className="page-wrapper flex">
          {NAV.map((n) => (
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
