import type { Metadata } from "next";
import Link from "next/link";
import {
  Package, Truck, Users, AlertTriangle,
  CheckCircle2, ChevronRight, TrendingUp, Shield
} from "lucide-react";

export const metadata: Metadata = { title: "Admin dashboard" };

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

const STATS = [
  { label: "Orders today",    value: "14",           color: "text-river",   Icon: Package },
  { label: "Active orders",   value: "6",            color: "text-river",   Icon: Truck },
  { label: "Open disputes",   value: "3",            color: "text-danger",  Icon: AlertTriangle },
  { label: "Revenue (Nov)",   value: fmt(4860000),   color: "text-success", Icon: TrendingUp },
];

const URGENT_DISPUTES = [
  { id: "D-049", orderId: "SL-2026-00812", type: "Sand not delivered", age: "3 hrs" },
  { id: "D-048", orderId: "SL-2026-00799", type: "Wrong quantity",     age: "1 day" },
  { id: "D-047", orderId: "SL-2026-00781", type: "Wrong sand type",    age: "2 days" },
];

const RECENT_ORDERS = [
  { id: "SL-2026-00831", sand: "Sharp Sand",   status: "done",     buyer: "Ebonyi" },
  { id: "SL-2026-00830", sand: "Plaster Sand", status: "on_way",   buyer: "Abakaliki" },
  { id: "SL-2026-00829", sand: "Filling Sand", status: "accepted", buyer: "Izzi" },
  { id: "SL-2026-00828", sand: "Sharp Sand",   status: "placed",   buyer: "Ikwo" },
];

const STATUS_BADGE: Record<string, string> = {
  placed: "badge-blue", accepted: "badge-blue", on_way: "badge-orange",
  delivered: "badge-orange", done: "badge-green", disputed: "badge-red",
};
const STATUS_LABEL: Record<string, string> = {
  placed: "New", accepted: "Accepted", on_way: "On the way",
  delivered: "Delivered", done: "Done", disputed: "Disputed",
};

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* River header */}
      <div className="bg-river px-4 pt-14 pb-6">
        <div className="page-wrapper max-w-2xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield size={20} className="text-white" />
            </div>
            <div>
              <p className="text-xs text-river-100">SandLink Admin</p>
              <h1 className="text-lg font-bold text-white">Dashboard</h1>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-6">

          {/* KPI strip */}
          <div className="grid grid-cols-2 gap-3">
            {STATS.map((s) => {
              const Icon = s.Icon;
              return (
                <div key={s.label} className="card p-4 flex items-start gap-3">
                  <div className="w-9 h-9 bg-cream rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className={s.color} />
                  </div>
                  <div>
                    <p className={`text-base font-black ${s.color} leading-tight`}>{s.value}</p>
                    <p className="text-xs text-ink-400 mt-0.5 leading-tight">{s.label}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Open disputes */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-ink">Open disputes</h2>
              <Link href="/admin/disputes" className="text-xs font-semibold text-river hover:underline">View all</Link>
            </div>
            <div className="space-y-2">
              {URGENT_DISPUTES.map((d) => (
                <Link
                  key={d.id}
                  href={`/admin/disputes/${d.id}`}
                  className="card-hover flex items-center gap-4 p-4"
                >
                  <div className="w-9 h-9 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <AlertTriangle size={16} className="text-amber-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-ink">{d.id}</p>
                      <span className="badge-red flex-shrink-0">Open</span>
                    </div>
                    <p className="text-xs text-ink-400 mt-0.5 truncate">{d.type} · {d.orderId}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-ink-400">{d.age}</p>
                    <ChevronRight size={14} className="text-ink-300 mt-1 ml-auto" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Recent orders */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-ink">Recent orders</h2>
              <Link href="/admin/orders" className="text-xs font-semibold text-river hover:underline">View all</Link>
            </div>
            <div className="card overflow-hidden">
              <div className="divide-y divide-ink-100">
                {RECENT_ORDERS.map((o) => (
                  <Link
                    key={o.id}
                    href={`/admin/orders/${o.id}`}
                    className="px-5 py-3.5 flex items-center gap-3 hover:bg-ink-50 transition-fast"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-ink">{o.id}</p>
                      <p className="text-xs text-ink-400 mt-0.5">{o.sand} · {o.buyer}</p>
                    </div>
                    <span className={STATUS_BADGE[o.status]}>{STATUS_LABEL[o.status]}</span>
                    <ChevronRight size={14} className="text-ink-300 flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Quick nav */}
          <section>
            <h2 className="text-base font-bold text-ink mb-3">Manage</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { href: "/admin/sellers",  Icon: Package,       label: "Sellers",  count: "24" },
                { href: "/admin/drivers",  Icon: Truck,         label: "Drivers",  count: "18" },
                { href: "/admin/users",    Icon: Users,         label: "Buyers",   count: "312" },
                { href: "/admin/disputes", Icon: AlertTriangle, label: "Disputes", count: "3" },
              ].map(({ href, Icon, label, count }) => (
                <Link
                  key={href}
                  href={href}
                  className="card-hover p-4 flex items-center gap-3"
                >
                  <div className="w-9 h-9 bg-cream rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-river" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">{label}</p>
                    <p className="text-xs text-ink-400">{count} total</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

        </div>
      </main>

    </div>
  );
}
