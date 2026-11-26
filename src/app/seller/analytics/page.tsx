import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, TrendingUp, Package, Star,
  ChevronRight, ArrowUpRight, ArrowDownRight
} from "lucide-react";

export const metadata: Metadata = { title: "Analytics" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const MONTHLY = [
  { month: "Jul", orders: 14, revenue: 294000 },
  { month: "Aug", orders: 18, revenue: 378000 },
  { month: "Sep", orders: 22, revenue: 462000 },
  { month: "Oct", orders: 29, revenue: 609000 },
  { month: "Nov", orders: 11, revenue: 231000 },
];

const SAND_TYPES = [
  { name: "Sharp Sand",   orders: 54, pct: 57, trend: "up" as const },
  { name: "Plaster Sand", orders: 29, pct: 31, trend: "up" as const },
  { name: "Filling Sand", orders: 11, pct: 12, trend: "down" as const },
];

const TOP_LGAS = [
  { lga: "Abakaliki", orders: 41, pct: 43 },
  { lga: "Ebonyi",    orders: 22, pct: 23 },
  { lga: "Ikwo",      orders: 15, pct: 16 },
  { lga: "Izzi",      orders: 11, pct: 12 },
  { lga: "Other",     orders:  5, pct:  6 },
];

const maxBar = Math.max(...MONTHLY.map((m) => m.orders));

export default function SellerAnalyticsPage() {
  const totalOrders  = MONTHLY.reduce((s, m) => s + m.orders, 0);
  const totalRevenue = MONTHLY.reduce((s, m) => s + m.revenue, 0);
  const avgOrder     = Math.round(totalRevenue / totalOrders);

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/seller/dashboard"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Dashboard</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Analytics</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          {/* KPI cards */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Total orders",   value: String(totalOrders),   sub: "Jul – Nov 2026",    Icon: Package,    color: "text-river" },
              { label: "Gross revenue",  value: fmt(totalRevenue),      sub: "Before 6% platform fee", Icon: TrendingUp, color: "text-success" },
              { label: "Avg order value",value: fmt(avgOrder),          sub: "Per completed order",    Icon: TrendingUp, color: "text-sand" },
              { label: "Avg rating",     value: "4.7",                  sub: "From 38 reviews",        Icon: Star,       color: "text-ochre" },
            ].map((k) => (
              <div key={k.label} className="card p-4">
                <k.Icon size={18} className={`${k.color} mb-3`} />
                <p className={`text-xl font-black ${k.color}`}>{k.value}</p>
                <p className="text-xs font-semibold text-ink mt-0.5">{k.label}</p>
                <p className="text-xs text-ink-400 mt-0.5">{k.sub}</p>
              </div>
            ))}
          </div>

          {/* Bar chart — orders per month */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-5">Orders per month</h2>
            <div className="flex items-end gap-3 h-28">
              {MONTHLY.map((m) => {
                const heightPct = Math.round((m.orders / maxBar) * 100);
                const isCurrent = m.month === "Nov";
                return (
                  <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-xs font-bold text-ink-500">{m.orders}</span>
                    <div
                      className={`w-full rounded-t-lg transition-fast ${isCurrent ? "bg-river" : "bg-river-200"}`}
                      style={{ height: `${heightPct}%`, minHeight: "6px" }}
                    />
                    <span className={`text-xs font-semibold ${isCurrent ? "text-river" : "text-ink-400"}`}>
                      {m.month}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-ink-400 text-center mt-3">
              November is partial · as of 17 Nov 2026
            </p>
          </div>

          {/* Sand type breakdown */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-4">Orders by sand type</h2>
            <div className="space-y-4">
              {SAND_TYPES.map((s) => (
                <div key={s.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-ink">{s.name}</span>
                      {s.trend === "up" ? (
                        <ArrowUpRight size={14} className="text-success" />
                      ) : (
                        <ArrowDownRight size={14} className="text-danger" />
                      )}
                    </div>
                    <span className="text-xs text-ink-400">{s.orders} orders · {s.pct}%</span>
                  </div>
                  <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-river rounded-full"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* LGA breakdown */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-4">Top delivery LGAs</h2>
            <div className="space-y-3">
              {TOP_LGAS.map((l) => (
                <div key={l.lga} className="flex items-center gap-3">
                  <div className="w-20 text-sm font-semibold text-ink">{l.lga}</div>
                  <div className="flex-1 h-2 bg-ink-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-sand rounded-full"
                      style={{ width: `${l.pct}%` }}
                    />
                  </div>
                  <div className="w-16 text-xs text-ink-400 text-right">{l.orders} orders</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="card divide-y divide-ink-100">
            {[
              { href: "/seller/payouts",  label: "Payout history",   sub: "Payments received" },
              { href: "/seller/listings", label: "My listings",      sub: "Active sand types" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="flex items-center gap-3 px-5 py-4 hover:bg-ink-50 transition-fast"
              >
                <div className="flex-1">
                  <p className="text-base font-semibold text-ink">{l.label}</p>
                  <p className="text-xs text-ink-400 mt-0.5">{l.sub}</p>
                </div>
                <ChevronRight size={14} className="text-ink-300" />
              </Link>
            ))}
          </div>

        </div>
      </main>

    </div>
  );
}
