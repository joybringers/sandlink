import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Phone, MapPin, CheckCircle2,
  XCircle, AlertTriangle, ChevronRight, Clock
} from "lucide-react";

export const metadata: Metadata = { title: "User detail" };

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

const USER = {
  name: "Emeka Eze",
  phone: "+234 802 XXX XXXX",
  lga: "Ebonyi",
  joined: "September 2026",
  status: "active" as const,
  ordersPlaced: 9,
  ordersCompleted: 7,
  disputes: 1,
  totalSpent: 294000,
  recentOrders: [
    { id: "SL-2026-00831", sand: "Sharp Sand",   status: "done",     total: 42000, date: "18 Nov" },
    { id: "SL-2026-00812", sand: "Sharp Sand",   status: "disputed", total: 42000, date: "15 Nov" },
    { id: "SL-2026-00790", sand: "Plaster Sand", status: "done",     total: 36000, date: "11 Nov" },
  ],
};

const STATUS_BADGE: Record<string, string> = {
  done: "badge-green", disputed: "badge-red", placed: "badge-blue",
  on_way: "badge-orange", accepted: "badge-blue",
};
const STATUS_LABEL: Record<string, string> = {
  done: "Done", disputed: "Disputed", placed: "New",
  on_way: "On the way", accepted: "Accepted",
};

export default function AdminUserDetailPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/admin/users" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Users</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink truncate">{USER.name}</h1>
          </div>
          <span className={USER.status === "active" ? "badge-green" : "badge-red"}>
            {USER.status === "active" ? "Active" : "Suspended"}
          </span>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-28">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {/* Profile card */}
          <div className="card p-5">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-river rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-black text-white">{USER.name[0]}</span>
              </div>
              <div className="flex-1">
                <p className="text-lg font-bold text-ink">{USER.name}</p>
                <div className="flex items-center gap-2 mt-1 text-sm text-ink-500">
                  <Phone size={13} className="text-ink-400" />
                  <span>{USER.phone}</span>
                </div>
                <div className="flex items-center gap-2 mt-1 text-sm text-ink-500">
                  <MapPin size={13} className="text-ink-400" />
                  <span>{USER.lga} · Member since {USER.joined}</span>
                </div>
              </div>
              <a href={`tel:${USER.phone}`} className="flex items-center gap-1 text-sm font-semibold text-river hover:underline flex-shrink-0">
                <Phone size={13} />Call
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: "Placed",    value: USER.ordersPlaced,    color: "text-ink" },
              { label: "Done",      value: USER.ordersCompleted, color: "text-success" },
              { label: "Disputes",  value: USER.disputes,        color: USER.disputes > 0 ? "text-danger" : "text-ink" },
              { label: "Spent",     value: fmt(USER.totalSpent), color: "text-river" },
            ].map((s) => (
              <div key={s.label} className="card p-3 text-center">
                <p className={`text-sm font-black ${s.color} leading-tight`}>{s.value}</p>
                <p className="text-xs text-ink-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Dispute warning */}
          {USER.disputes > 0 && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
              <AlertTriangle size={15} className="text-amber-500 flex-shrink-0" />
              <p className="text-sm text-ink">This user has {USER.disputes} open or resolved dispute{USER.disputes > 1 ? "s" : ""}.</p>
            </div>
          )}

          {/* Recent orders */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">Recent orders</h2>
              <Link href="/admin/orders" className="text-xs font-semibold text-river hover:underline">All</Link>
            </div>
            <div className="divide-y divide-ink-100">
              {USER.recentOrders.map((o) => (
                <Link
                  key={o.id}
                  href={`/admin/orders/${o.id}`}
                  className="px-5 py-3.5 flex items-center gap-3 hover:bg-ink-50 transition-fast"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-ink">{o.id}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{o.sand} · {o.date}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={STATUS_BADGE[o.status]}>{STATUS_LABEL[o.status]}</span>
                    <span className="text-sm font-bold text-ink">{fmt(o.total)}</span>
                    <ChevronRight size={14} className="text-ink-300" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Admin actions */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-2xl mx-auto flex gap-3">
          <button className="flex-1 h-12 flex items-center justify-center gap-2 border-2 border-danger text-danger font-semibold rounded-2xl hover:bg-red-50 transition-fast text-sm">
            <XCircle size={16} />
            Suspend user
          </button>
          <button className="flex-1 h-12 flex items-center justify-center gap-2 bg-river text-white font-semibold rounded-2xl hover:bg-river-700 transition-fast text-sm">
            <Phone size={16} />
            Call user
          </button>
        </div>
      </div>
    </div>
  );
}
