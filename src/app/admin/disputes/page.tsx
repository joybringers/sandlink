import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, AlertTriangle, CheckCircle2,
  Clock, ChevronRight, Search
} from "lucide-react";

export const metadata: Metadata = { title: "Disputes" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

type DisputeStatus = "open" | "reviewing" | "resolved" | "auto_released";
type DisputeType = "not_delivered" | "wrong_quantity" | "wrong_grade" | "other";

const DISPUTES: {
  id: string;
  orderId: string;
  buyer: string;
  seller: string;
  amount: number;
  type: DisputeType;
  typeLabel: string;
  status: DisputeStatus;
  statusLabel: string;
  age: string;
  urgent: boolean;
}[] = [
  { id: "D-048", orderId: "SL-2026-00812", buyer: "Ifeoma Ani",        seller: "Mama Chioma Sand",        amount: 21000, type: "not_delivered",  typeLabel: "Not delivered",   status: "reviewing",  statusLabel: "Reviewing",  age: "4 hrs ago",  urgent: true },
  { id: "D-047", orderId: "SL-2026-00779", buyer: "Emeka Okafor",      seller: "Obinna Sand Supplies",    amount: 21000, type: "wrong_quantity", typeLabel: "Wrong quantity",  status: "open",       statusLabel: "Open",       age: "8 hrs ago",  urgent: true },
  { id: "D-046", orderId: "SL-2026-00761", buyer: "Chidi Nkwachukwu",  seller: "Grace Obi Sand",          amount: 15500, type: "wrong_grade",    typeLabel: "Wrong grade",     status: "open",       statusLabel: "Open",       age: "1 day ago",  urgent: false },
  { id: "D-045", orderId: "SL-2026-00744", buyer: "Sunday Nweke",       seller: "Nwosu Building Materials", amount: 18000, type: "not_delivered",  typeLabel: "Not delivered",   status: "resolved",   statusLabel: "Resolved",   age: "2 days ago", urgent: false },
  { id: "D-044", orderId: "SL-2026-00731", buyer: "Ngozi Ugwu",         seller: "Obinna Sand Supplies",    amount: 42000, type: "wrong_quantity", typeLabel: "Wrong quantity",  status: "auto_released", statusLabel: "Auto-released", age: "3 days ago", urgent: false },
];

const STATUS_CONFIG: Record<DisputeStatus, { Icon: typeof AlertTriangle; iconBg: string; iconColor: string; badge: string }> = {
  open:          { Icon: AlertTriangle, iconBg: "bg-red-50",   iconColor: "text-danger",    badge: "badge-red"   },
  reviewing:     { Icon: Clock,         iconBg: "bg-amber-50", iconColor: "text-amber-500", badge: "badge-orange" },
  resolved:      { Icon: CheckCircle2,  iconBg: "bg-green-50", iconColor: "text-success",   badge: "badge-green" },
  auto_released: { Icon: CheckCircle2,  iconBg: "bg-ink-50",   iconColor: "text-ink-400",   badge: "badge-gray"  },
};

export default function AdminDisputesPage() {
  const open      = DISPUTES.filter((d) => d.status === "open").length;
  const urgent    = DISPUTES.filter((d) => d.urgent).length;
  const reviewing = DISPUTES.filter((d) => d.status === "reviewing").length;

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/admin"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Admin</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Disputes</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Open",       value: open,      color: "text-danger" },
              { label: "Urgent",     value: urgent,    color: "text-amber-500" },
              { label: "Reviewing",  value: reviewing, color: "text-river" },
            ].map((s) => (
              <div key={s.label} className="card p-4 text-center">
                <p className={`text-xl font-black ${s.color} leading-tight`}>{s.value}</p>
                <p className="text-xs text-ink-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              placeholder="Search by order ID, buyer or seller&hellip;"
              className="input pl-10"
            />
          </div>

          {/* Filter chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
            {["All", "Open", "Reviewing", "Resolved"].map((f, i) => (
              <button
                key={f}
                className={`flex-shrink-0 h-9 px-4 rounded-full text-sm font-semibold border transition-fast ${
                  i === 0
                    ? "bg-river text-white border-river"
                    : "bg-white text-ink-600 border-ink-200 hover:border-river hover:text-river"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Dispute list */}
          <div className="space-y-3">
            {DISPUTES.map((d) => {
              const cfg = STATUS_CONFIG[d.status];
              const Icon = cfg.Icon;
              return (
                <Link
                  key={d.id}
                  href={`/admin/disputes/${d.id}`}
                  className="card-hover block p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.iconBg}`}>
                      <Icon size={18} className={cfg.iconColor} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-bold text-ink">{d.id}</p>
                          {d.urgent && <span className="badge-red">Urgent</span>}
                        </div>
                        <span className={cfg.badge}>{d.statusLabel}</span>
                      </div>
                      <p className="text-xs text-ink-500 mt-0.5">
                        {d.orderId} · {d.typeLabel}
                      </p>
                      <div className="flex items-center gap-1.5 mt-0.5 text-xs text-ink-400">
                        <span>{d.buyer}</span>
                        <span>·</span>
                        <span>{d.seller}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-ink-100 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-ink-400">Order amount</p>
                      <p className="text-sm font-bold text-ink">{fmt(d.amount)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-ink-400">{d.age}</p>
                      <ChevronRight size={14} className="text-ink-300" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

        </div>
      </main>

    </div>
  );
}
