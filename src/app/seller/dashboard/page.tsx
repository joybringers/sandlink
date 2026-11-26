import type { Metadata } from "next";
import Link from "next/link";
import {
  Package, Wallet, List, User, TrendingUp,
  Clock, Truck, CheckCircle2, AlertTriangle,
  ChevronRight, Plus, Bell
} from "lucide-react";

export const metadata: Metadata = { title: "Seller dashboard" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

type OrderStatus = "placed" | "accepted" | "on_way" | "delivered" | "done" | "disputed";

const ACTIVE_ORDERS: {
  id: string;
  buyer: string;
  sand: string;
  amount: number;
  payout: number;
  slot: string;
  status: OrderStatus;
  statusLabel: string;
  deadline?: string;
}[] = [
  {
    id: "SL-2026-00848",
    buyer: "Chidi Okonkwo",
    sand: "Sharp Sand · 1×5T",
    amount: 21000,
    payout: 19740,
    slot: "Today · PM",
    status: "placed",
    statusLabel: "Awaiting your response",
    deadline: "Accept by 11:30 am",
  },
  {
    id: "SL-2026-00847",
    buyer: "Nnamdi Ezenwachi",
    sand: "Sharp Sand · 1×5T",
    amount: 21000,
    payout: 19740,
    slot: "Wed 19 Nov · AM",
    status: "on_way",
    statusLabel: "On the way",
  },
];

const STATUS_ICON: Record<OrderStatus, { Icon: typeof Package; color: string; bg: string }> = {
  placed:    { Icon: Clock,         color: "text-river",     bg: "bg-river-50" },
  accepted:  { Icon: CheckCircle2,  color: "text-river",     bg: "bg-river-50" },
  on_way:    { Icon: Truck,         color: "text-river",     bg: "bg-river-50" },
  delivered: { Icon: CheckCircle2,  color: "text-success",   bg: "bg-green-50" },
  done:      { Icon: CheckCircle2,  color: "text-success",   bg: "bg-green-50" },
  disputed:  { Icon: AlertTriangle, color: "text-amber-500", bg: "bg-amber-50" },
};

export default function SellerDashboardPage() {
  const needsAction = ACTIVE_ORDERS.filter((o) => o.status === "placed").length;

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* River header */}
      <header className="bg-river px-4 pt-10 pb-6">
        <div className="page-wrapper max-w-2xl mx-auto flex items-start justify-between gap-3">
          <div>
            <p className="text-river-100 text-xs font-semibold uppercase tracking-wider">Seller</p>
            <h1 className="text-white text-xl font-bold mt-0.5">Obinna Sand Supplies</h1>
            <p className="text-river-200 text-sm mt-1">Good morning, Obinna</p>
          </div>
          <Link href="/notifications" className="relative mt-1">
            <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center">
              <Bell size={18} className="text-white" />
            </div>
            {needsAction > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                {needsAction}
              </span>
            )}
          </Link>
        </div>

        {/* KPI strip */}
        <div className="page-wrapper max-w-2xl mx-auto mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "Active orders",   value: String(ACTIVE_ORDERS.length) },
            { label: "This month",      value: fmt(149430) },
            { label: "Rating",          value: "4.8 ★" },
          ].map((s) => (
            <div key={s.label} className="bg-white/10 rounded-xl p-3 text-center">
              <p className="text-white font-bold text-base">{s.value}</p>
              <p className="text-river-200 text-xs mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28 space-y-6">
        <div className="page-wrapper max-w-2xl mx-auto space-y-6">

          {/* Needs-action banner */}
          {needsAction > 0 && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
              <Clock size={18} className="text-amber-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-bold text-ink">
                  {needsAction} order{needsAction > 1 ? "s" : ""} need{needsAction === 1 ? "s" : ""} your response
                </p>
                <p className="text-xs text-ink-500 mt-0.5">Accept or decline within 2 hours or the order is auto-cancelled.</p>
              </div>
            </div>
          )}

          {/* Active orders */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-ink">Active orders</h2>
              <Link href="/seller/orders" className="flex items-center gap-1 text-sm font-semibold text-river hover:underline">
                All orders
                <ChevronRight size={14} />
              </Link>
            </div>

            {ACTIVE_ORDERS.length === 0 ? (
              <div className="card p-8 text-center">
                <Package size={28} className="text-ink-200 mx-auto mb-3" />
                <p className="text-sm font-semibold text-ink">No active orders</p>
                <p className="text-xs text-ink-400 mt-1">New orders will appear here.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {ACTIVE_ORDERS.map((o) => {
                  const cfg = STATUS_ICON[o.status];
                  const Icon = cfg.Icon;
                  return (
                    <Link
                      key={o.id}
                      href={`/seller/orders/${o.id}`}
                      className="card-hover block p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                          <Icon size={18} className={cfg.color} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-bold text-ink">{o.id}</p>
                            {o.status === "placed" ? (
                              <span className="badge-orange">{o.deadline}</span>
                            ) : (
                              <span className="badge-blue">{o.statusLabel}</span>
                            )}
                          </div>
                          <p className="text-sm text-ink-500 mt-0.5">{o.sand}</p>
                          <p className="text-xs text-ink-400 mt-0.5">{o.buyer} · {o.slot}</p>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-ink-100 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-ink-400">Your payout</p>
                          <p className="text-base font-bold text-success">{fmt(o.payout)}</p>
                        </div>
                        <ChevronRight size={15} className="text-ink-300" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>

          {/* Quick actions */}
          <section>
            <h2 className="text-base font-bold text-ink mb-3">Quick actions</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Add listing",    sub: "New sand type",       Icon: Plus,       href: "/seller/listings/new",  bg: "bg-river-50",   iconColor: "text-river" },
                { label: "My listings",    sub: "Manage prices",       Icon: List,       href: "/seller/listings",      bg: "bg-river-50",   iconColor: "text-river" },
                { label: "Payouts",        sub: "Earnings history",    Icon: Wallet,     href: "/seller/payouts",       bg: "bg-green-50",   iconColor: "text-success" },
                { label: "Analytics",      sub: "Orders & ratings",    Icon: TrendingUp, href: "/seller/analytics",     bg: "bg-ink-50",     iconColor: "text-ink-500" },
              ].map((a) => (
                <Link
                  key={a.label}
                  href={a.href}
                  className="card-hover p-4 flex items-start gap-3"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${a.bg}`}>
                    <a.Icon size={18} className={a.iconColor} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">{a.label}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{a.sub}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60">
        <div className="page-wrapper max-w-2xl mx-auto flex">
          {[
            { href: "/seller/dashboard", Icon: TrendingUp, label: "Home",     active: true  },
            { href: "/seller/orders",    Icon: Package,    label: "Orders",   active: false },
            { href: "/seller/listings",  Icon: List,       label: "Listings", active: false },
            { href: "/seller/payouts",   Icon: Wallet,     label: "Payouts",  active: false },
            { href: "/seller/account",   Icon: User,       label: "Account",  active: false },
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
