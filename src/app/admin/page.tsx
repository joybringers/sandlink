import type { Metadata } from "next";
import Link from "next/link";
import {
  Users, Package, AlertCircle, TrendingUp,
  Eye, ChevronRight, Shield,
  LayoutDashboard, List, Settings, FileText,
  BarChart3, ClipboardList, Wallet, CheckCircle2
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Admin console" };

const STATS = [
  { label: "Sellers to verify",  value: "4",        change: "+2 today",    Icon: Users,      color: "text-orange-600 bg-orange-50",  href: "/admin/sellers" },
  { label: "Open disputes",       value: "2",        change: "1 urgent",    Icon: AlertCircle, color: "text-danger bg-red-50",        href: "/admin/disputes" },
  { label: "Orders today",        value: "19",       change: "₦387,000",   Icon: Package,    color: "text-river bg-river-50",        href: "/admin/orders" },
  { label: "Payouts pending",     value: "₦84,500", change: "3 orders",    Icon: TrendingUp, color: "text-success bg-green-50",      href: "/admin/payouts" },
];

const SELLER_QUEUE = [
  { name: "Ugwu Sand & Gravel",  lga: "Ishielu",  wait: "2h",   docs: 3, urgent: false },
  { name: "Ikenna Enterprises",  lga: "Ikwo",     wait: "5h",   docs: 2, urgent: false },
  { name: "Mama Chioma Sand",    lga: "Ebonyi",   wait: "23h",  docs: 2, urgent: true  },
  { name: "Ezeocha Quarry",      lga: "Afikpo N", wait: "1d2h", docs: 4, urgent: true  },
];

const OPEN_DISPUTES = [
  {
    id: "DSP-00031",
    orderId: "SL-2026-00799",
    type: "No delivery",
    opened: "3h ago",
    value: "₦42,000",
    urgent: false,
    deadline: null,
  },
  {
    id: "DSP-00030",
    orderId: "SL-2026-00781",
    type: "Short load",
    opened: "1d 6h ago",
    value: "₦18,500",
    urgent: true,
    deadline: "10h left",
  },
];

const RECENT_ORDERS = [
  { id: "SL-2026-00847", buyer: "Abakaliki", seller: "Obinna Sand", status: "Waiting",  amount: "₦21,000" },
  { id: "SL-2026-00846", buyer: "Izzi",      seller: "Eze Quarry",  status: "On way",   amount: "₦32,000" },
  { id: "SL-2026-00845", buyer: "Ikwo",      seller: "Obinna Sand", status: "Done",     amount: "₦18,500" },
  { id: "SL-2026-00844", buyer: "Abakaliki", seller: "Chukwu Sand", status: "Refunded", amount: "₦14,000" },
];

const STATUS_STYLES: Record<string, string> = {
  "Waiting":  "badge-orange",
  "On way":   "badge-blue",
  "Done":     "badge-green",
  "Refunded": "badge-gray",
  "Dispute":  "badge-red",
};

const SIDEBAR_NAV = [
  { href: "/admin",          label: "Dashboard",   Icon: LayoutDashboard, badge: null, active: true },
  { href: "/admin/sellers",  label: "Sellers",     Icon: Users,           badge: "4",  active: false },
  { href: "/admin/orders",   label: "Orders",      Icon: Package,         badge: null, active: false },
  { href: "/admin/disputes", label: "Disputes",    Icon: AlertCircle,     badge: "2",  active: false },
  { href: "/admin/payouts",  label: "Payouts",     Icon: Wallet,          badge: null, active: false },
  { href: "/admin/listings", label: "Listings",    Icon: ClipboardList,   badge: null, active: false },
  { href: "/admin/settings", label: "Settings",    Icon: Settings,        badge: null, active: false },
  { href: "/admin/audit",    label: "Audit log",   Icon: FileText,        badge: null, active: false },
];

const QUICK_LINKS = [
  { href: "/admin/settings", label: "Settings & rules", Icon: Settings },
  { href: "/admin/listings", label: "Review listings",  Icon: List },
  { href: "/admin/audit",    label: "Audit log",        Icon: FileText },
  { href: "/admin/reports",  label: "Weekly report",    Icon: BarChart3 },
];

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen flex bg-ink-100/40">

      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-river min-h-screen sticky top-0">
        <div className="p-6 border-b border-river-800">
          <Logo size="md" variant="light" />
          <span className="mt-2 text-xs text-river-300 font-medium block">Admin console</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {SIDEBAR_NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-fast ${
                n.active
                  ? "bg-white/15 text-white"
                  : "text-river-200 hover:bg-white/10 hover:text-white"
              }`}
            >
              <n.Icon size={18} strokeWidth={n.active ? 2.5 : 2} />
              <span className="flex-1">{n.label}</span>
              {n.badge && (
                <span className="bg-danger text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {n.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-river-800">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-river-800/50">
            <div className="w-8 h-8 rounded-full bg-river-300 flex items-center justify-center text-sm font-bold text-river-900">
              A
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Admin</p>
              <p className="text-xs text-river-300">SandLink staff</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">

        {/* Top bar */}
        <header className="bg-white border-b border-ink-200/40 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="lg:hidden">
            <Logo size="sm" />
          </div>
          <h1 className="text-xl font-bold text-ink hidden lg:block">Dashboard</h1>
          <div className="flex items-center gap-3 ml-auto">
            <Link
              href="/admin/place-order"
              className="h-10 px-5 bg-river text-white text-sm font-semibold rounded-xl
                         flex items-center gap-2 hover:bg-river-800 transition-fast"
            >
              Place order for caller
            </Link>
            <button className="h-10 w-10 bg-ink-100 rounded-xl flex items-center justify-center hover:bg-ink-200 transition-fast">
              <Shield size={18} className="text-ink-600" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">

          {/* Stats */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <Link key={s.label} href={s.href} className="card-hover p-5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${s.color}`}>
                  <s.Icon size={20} />
                </div>
                <p className="text-2xl font-bold text-ink">{s.value}</p>
                <p className="text-sm text-ink-500 mt-0.5">{s.label}</p>
                <p className="text-xs text-ink-400 mt-1">{s.change}</p>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

            {/* Seller verification queue */}
            <div className="card overflow-hidden">
              <div className="px-6 py-4 border-b border-ink-100 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-ink">Seller verification queue</h2>
                  <p className="text-sm text-ink-500">Target: check within 1 working day</p>
                </div>
                <Link href="/admin/sellers" className="text-sm font-semibold text-river hover:underline">
                  View all
                </Link>
              </div>
              <div className="divide-y divide-ink-100">
                {SELLER_QUEUE.map((s) => (
                  <Link
                    key={s.name}
                    href={`/admin/sellers/verify?name=${encodeURIComponent(s.name)}`}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-ink-50 transition-fast"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      s.urgent ? "bg-red-100" : "bg-river-50"
                    }`}>
                      <Users size={18} className={s.urgent ? "text-danger" : "text-river"} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-base font-semibold text-ink truncate">{s.name}</p>
                        {s.urgent && <span className="badge-red flex-shrink-0">Overdue</span>}
                      </div>
                      <p className="text-sm text-ink-500">
                        {s.lga} LGA &middot; {s.docs} documents
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-medium text-ink-600">{s.wait}</p>
                      <p className="text-xs text-ink-400">waiting</p>
                    </div>
                    <ChevronRight size={16} className="text-ink-300" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Open disputes */}
            <div className="card overflow-hidden">
              <div className="px-6 py-4 border-b border-ink-100 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-ink">Open disputes</h2>
                  <p className="text-sm text-ink-500">Target: decide within 2 working days</p>
                </div>
                <Link href="/admin/disputes" className="text-sm font-semibold text-river hover:underline">
                  View all
                </Link>
              </div>
              <div className="divide-y divide-ink-100">
                {OPEN_DISPUTES.map((d) => (
                  <Link
                    key={d.id}
                    href={`/admin/disputes/${d.id}`}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-ink-50 transition-fast"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      d.urgent ? "bg-red-100" : "bg-orange-50"
                    }`}>
                      <AlertCircle size={18} className={d.urgent ? "text-danger" : "text-orange-500"} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-base font-semibold text-ink">{d.id}</p>
                        {d.urgent && <span className="badge-red flex-shrink-0">Urgent</span>}
                      </div>
                      <p className="text-sm text-ink-500">
                        {d.orderId} &middot; {d.type}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-medium text-ink">{d.value}</p>
                      <p className={`text-xs ${d.urgent ? "text-danger font-semibold" : "text-ink-400"}`}>
                        {d.urgent ? d.deadline : d.opened}
                      </p>
                    </div>
                    <ChevronRight size={16} className="text-ink-300" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Recent orders table */}
          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-ink-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink">Recent orders</h2>
              <div className="flex items-center gap-3">
                <Link href="/admin/orders" className="text-sm font-semibold text-river hover:underline">
                  View all
                </Link>
                <button className="h-9 px-4 bg-ink-100 text-ink-600 text-sm font-medium rounded-xl hover:bg-ink-200 transition-fast">
                  Export CSV
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-ink-50 border-b border-ink-100">
                    {["Order", "Buyer", "Seller", "Amount", "Status", "Actions"].map((h) => (
                      <th
                        key={h}
                        className="px-6 py-3 text-left text-xs font-semibold text-ink-500 uppercase tracking-wide"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {RECENT_ORDERS.map((o) => (
                    <tr key={o.id} className="hover:bg-ink-50 transition-fast">
                      <td className="px-6 py-4 font-mono text-sm font-medium text-river">{o.id}</td>
                      <td className="px-6 py-4 text-ink">{o.buyer}</td>
                      <td className="px-6 py-4 text-ink">{o.seller}</td>
                      <td className="px-6 py-4 font-semibold text-ink">{o.amount}</td>
                      <td className="px-6 py-4">
                        <span className={STATUS_STYLES[o.status] ?? "badge-gray"}>{o.status}</span>
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          href={`/admin/orders/${o.id}`}
                          className="flex items-center gap-1 text-river hover:underline font-medium"
                        >
                          <Eye size={14} />
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick links */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {QUICK_LINKS.map((q) => (
              <Link key={q.href} href={q.href} className="card-hover flex items-center gap-3 p-4">
                <div className="w-9 h-9 rounded-xl bg-river-50 flex items-center justify-center flex-shrink-0">
                  <q.Icon size={18} className="text-river" />
                </div>
                <span className="text-sm font-semibold text-ink">{q.label}</span>
              </Link>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
