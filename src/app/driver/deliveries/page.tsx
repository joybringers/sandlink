import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, CheckCircle2, XCircle, AlertTriangle,
  ChevronRight, Truck, Search
} from "lucide-react";

export const metadata: Metadata = { title: "My deliveries" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

type DeliveryStatus = "done" | "cancelled" | "disputed";

const DELIVERIES: {
  id: string;
  orderId: string;
  buyer: string;
  sand: string;
  lga: string;
  date: string;
  earnings: number;
  status: DeliveryStatus;
  statusLabel: string;
}[] = [
  { id: "d1", orderId: "SL-2026-00831", buyer: "Ngozi Ugwu",        sand: "Plaster Sand ·2×5T", lga: "Ebonyi",     date: "18 Nov 2026", earnings: 2800, status: "done",      statusLabel: "Completed" },
  { id: "d2", orderId: "SL-2026-00819", buyer: "Chidi Nkwachukwu",  sand: "Sharp Sand ·1×10T",  lga: "Ikwo",       date: "17 Nov 2026", earnings: 2800, status: "done",      statusLabel: "Completed" },
  { id: "d3", orderId: "SL-2026-00805", buyer: "Sunday Nweke",       sand: "Plaster Sand ·1×5T", lga: "Ezza North", date: "15 Nov 2026", earnings: 1400, status: "done",      statusLabel: "Completed" },
  { id: "d4", orderId: "SL-2026-00798", buyer: "Ifeoma Ani",         sand: "Sharp Sand ·2×5T",   lga: "Izzi",       date: "14 Nov 2026", earnings: 2800, status: "done",      statusLabel: "Completed" },
  { id: "d5", orderId: "SL-2026-00791", buyer: "Obiageli Eze",       sand: "Sharp Sand ·1×5T",   lga: "Abakaliki",  date: "13 Nov 2026", earnings: 0,    status: "cancelled", statusLabel: "Cancelled" },
  { id: "d6", orderId: "SL-2026-00779", buyer: "Emeka Okafor",       sand: "Sharp Sand ·1×5T",   lga: "Abakaliki",  date: "10 Nov 2026", earnings: 1400, status: "disputed",  statusLabel: "Disputed" },
];

const STATUS_CONFIG: Record<DeliveryStatus, { Icon: typeof Truck; iconBg: string; iconColor: string; badge: string }> = {
  done:      { Icon: CheckCircle2,  iconBg: "bg-green-50",  iconColor: "text-success",   badge: "badge-green"  },
  cancelled: { Icon: XCircle,       iconBg: "bg-ink-50",    iconColor: "text-ink-400",   badge: "badge-gray"   },
  disputed:  { Icon: AlertTriangle, iconBg: "bg-amber-50",  iconColor: "text-amber-500", badge: "badge-orange" },
};

export default function DriverDeliveriesPage() {
  const done      = DELIVERIES.filter((d) => d.status === "done").length;
  const totalEarned = DELIVERIES.reduce((s, d) => s + d.earnings, 0);
  const thisMonth = DELIVERIES.filter((d) => d.date.includes("Nov 2026")).length;

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/driver/dashboard"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">My dashboard</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">My deliveries</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Completed",    value: done,            color: "text-success" },
              { label: "This month",   value: thisMonth,       color: "text-river" },
              { label: "Total earned", value: fmt(totalEarned), color: "text-ink" },
            ].map((s) => (
              <div key={s.label} className="card p-4 text-center">
                <p className={`text-lg font-black ${s.color} leading-tight`}>{s.value}</p>
                <p className="text-xs text-ink-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              placeholder="Search by order ID or buyer&hellip;"
              className="input pl-10"
            />
          </div>

          {/* Filter chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
            {["All", "Completed", "Cancelled", "Disputed"].map((f) => (
              <button
                key={f}
                className={`flex-shrink-0 h-9 px-4 rounded-full text-sm font-semibold border transition-fast ${
                  f === "All"
                    ? "bg-river text-white border-river"
                    : "bg-white text-ink-600 border-ink-200 hover:border-river hover:text-river"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Delivery list */}
          <div className="space-y-3">
            {DELIVERIES.map((d) => {
              const cfg = STATUS_CONFIG[d.status];
              const Icon = cfg.Icon;
              return (
                <div key={d.id} className="card p-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.iconBg}`}>
                      <Icon size={18} className={cfg.iconColor} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-ink">{d.orderId}</p>
                        <span className={cfg.badge}>{d.statusLabel}</span>
                      </div>
                      <p className="text-sm text-ink-500 mt-0.5">{d.sand}</p>
                      <div className="flex items-center gap-1.5 mt-0.5 text-xs text-ink-400">
                        <span>{d.buyer}</span>
                        <span>·</span>
                        <span>{d.lga}</span>
                        <span>·</span>
                        <span>{d.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-ink-100 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-ink-400">Your earnings</p>
                      <p className={`text-base font-bold ${d.earnings > 0 ? "text-success" : "text-ink-300"}`}>
                        {d.earnings > 0 ? fmt(d.earnings) : "Nil"}
                      </p>
                    </div>
                    <Link
                      href={`/driver/delivery/${d.orderId}`}
                      className="flex items-center gap-1 text-sm font-semibold text-river hover:underline"
                    >
                      View
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </main>

    </div>
  );
}
