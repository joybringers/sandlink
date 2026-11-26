import type { Metadata } from "next";
import Link from "next/link";
import {
  Package, AlertTriangle, Shield, Users,
  FileText, Truck, TrendingUp, ChevronRight, Clock
} from "lucide-react";

export const metadata: Metadata = { title: "Admin" };

const STATS = [
  { label: "Active orders",         value: 14,  color: "text-river",   href: "/admin/orders"   },
  { label: "Open disputes",         value: 3,   color: "text-amber-500", href: "/admin/disputes" },
  { label: "Pending verifications", value: 7,   color: "text-danger",  href: "/admin/sellers"  },
  { label: "Drivers on delivery",   value: 9,   color: "text-success", href: "/admin/drivers"  },
];

const QUICK_LINKS = [
  { label: "Orders",          sub: "Track all active orders",         Icon: Package,       href: "/admin/orders",   badge: 14, badgeType: "blue" as const },
  { label: "Disputes",        sub: "Review open buyer disputes",      Icon: AlertTriangle, href: "/admin/disputes", badge: 3,  badgeType: "orange" as const },
  { label: "Seller verify",   sub: "Approve pending seller accounts", Icon: Shield,        href: "/admin/sellers",  badge: 7,  badgeType: "red" as const },
  { label: "Drivers",         sub: "Manage and track drivers",        Icon: Truck,         href: "/admin/drivers",  badge: 0,  badgeType: "blue" as const },
  { label: "Field reports",   sub: "Review agent submissions",        Icon: FileText,      href: "/admin/reports",  badge: 2,  badgeType: "red" as const },
  { label: "Settings",        sub: "Commission, hours, SMS config",   Icon: TrendingUp,    href: "/admin/settings", badge: 0,  badgeType: "blue" as const },
];

const ACTIVITY = [
  { time: "2 min ago",  text: "New order SL-2026-00848 placed — Nnamdi Ezenwachi",      type: "order" },
  { time: "14 min ago", text: "Seller verification submitted — Grace Obi Sand Supplies", type: "verify" },
  { time: "1 hr ago",   text: "Dispute opened on SL-2026-00812 — Emeka Okafor",          type: "dispute" },
  { time: "2 hr ago",   text: "Driver Chinedu Eze suspended — complaint received",        type: "driver" },
  { time: "3 hr ago",   text: "Agent report RPT-0040 submitted — Adaeze Offor",           type: "report" },
];

const BADGE_CLASS: Record<string, string> = {
  blue: "badge-blue", orange: "badge-orange", red: "badge-red",
};

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-river">
        <div className="page-wrapper flex items-center justify-between h-16">
          <div>
            <p className="text-river-100 text-xs font-semibold uppercase tracking-wider">Admin</p>
            <h1 className="text-white text-lg font-bold leading-tight">SandLink Operations</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/admin/reports" className="relative">
              <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center">
                <FileText size={18} className="text-white" />
              </div>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger rounded-full flex items-center justify-center text-white text-[10px] font-bold">2</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-6">

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3">
            {STATS.map((s) => (
              <Link key={s.label} href={s.href} className="card-hover p-5">
                <p className={`text-3xl font-black ${s.color}`}>{s.value}</p>
                <p className="text-xs text-ink-500 mt-1 leading-tight">{s.label}</p>
              </Link>
            ))}
          </div>

          {/* Revenue today */}
          <div className="card p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-river-50 rounded-2xl flex items-center justify-center flex-shrink-0">
              <TrendingUp size={22} className="text-river" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-ink-400 font-semibold uppercase tracking-wide">Revenue today</p>
              <p className="text-2xl font-black text-ink mt-0.5">₦294,000</p>
              <p className="text-xs text-success mt-0.5">Platform fees: ₦17,640 · 14 orders</p>
            </div>
          </div>

          {/* Quick links */}
          <section>
            <h2 className="text-base font-bold text-ink mb-3">Manage</h2>
            <div className="card overflow-hidden divide-y divide-ink-100">
              {QUICK_LINKS.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="flex items-center gap-3 px-5 py-4 hover:bg-ink-50 transition-fast"
                >
                  <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <l.Icon size={16} className="text-river" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-ink">{l.label}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{l.sub}</p>
                  </div>
                  {l.badge > 0 && (
                    <span className={BADGE_CLASS[l.badgeType]}>{l.badge}</span>
                  )}
                  <ChevronRight size={15} className="text-ink-300 flex-shrink-0" />
                </Link>
              ))}
            </div>
          </section>

          {/* Recent activity */}
          <section>
            <h2 className="text-base font-bold text-ink mb-3">Recent activity</h2>
            <div className="card p-5">
              <div className="relative pl-5 space-y-5">
                <div className="absolute left-1.5 top-2 bottom-2 w-px bg-ink-100" />
                {ACTIVITY.map((a, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-white border-2 border-river" />
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Clock size={11} className="text-ink-400" />
                      <p className="text-xs text-ink-400">{a.time}</p>
                    </div>
                    <p className="text-sm text-ink leading-snug">{a.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Users summary */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100 flex items-center gap-2">
              <Users size={16} className="text-river" />
              <h2 className="text-base font-bold text-ink">Users</h2>
            </div>
            <div className="divide-y divide-ink-100">
              {[
                { label: "Verified sellers",      value: 23, href: "/admin/sellers" },
                { label: "Registered drivers",    value: 18, href: "/admin/drivers" },
                { label: "Registered buyers",     value: 341, href: "#" },
              ].map((u) => (
                <Link
                  key={u.label}
                  href={u.href}
                  className="px-5 py-3.5 flex items-center justify-between hover:bg-ink-50 transition-fast"
                >
                  <span className="text-sm text-ink-600">{u.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-ink">{u.value}</span>
                    <ChevronRight size={14} className="text-ink-300" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </main>

    </div>
  );
}
