import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Clock, CheckCircle2, Truck,
  AlertTriangle, XCircle, ChevronRight, Package
} from "lucide-react";

export const metadata: Metadata = { title: "My orders" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

type OrderStatus = "placed" | "accepted" | "on_way" | "delivered" | "done" | "disputed" | "cancelled";

const ORDERS: {
  id: string;
  sand: string;
  seller: string;
  lga: string;
  amount: number;
  date: string;
  slot: string;
  status: OrderStatus;
  statusLabel: string;
}[] = [
  { id: "SL-2026-00848", sand: "Sharp Sand · 1×5T",   seller: "Obinna Sand Supplies", lga: "Abakaliki",  amount: 21000, date: "18 Nov 2026", slot: "PM",        status: "placed",    statusLabel: "Awaiting seller" },
  { id: "SL-2026-00831", sand: "Plaster Sand · 2×5T", seller: "Obinna Sand Supplies", lga: "Ebonyi",     amount: 42000, date: "16 Nov 2026", slot: "AM",        status: "done",      statusLabel: "Completed" },
  { id: "SL-2026-00812", sand: "Sharp Sand · 1×5T",   seller: "Mama Chioma Sand",     lga: "Ezza North", amount: 20000, date: "14 Nov 2026", slot: "PM",        status: "disputed",  statusLabel: "Disputed" },
  { id: "SL-2026-00794", sand: "Filling Sand · 2×5T", seller: "Grace Obi Sand",       lga: "Abakaliki",  amount: 31000, date: "10 Nov 2026", slot: "AM",        status: "done",      statusLabel: "Completed" },
  { id: "SL-2026-00763", sand: "Plaster Sand · 1×5T", seller: "Nwosu Building",       lga: "Izzi",       amount: 18000, date: "5 Nov 2026",  slot: "PM",        status: "cancelled", statusLabel: "Cancelled" },
];

const STATUS_CONFIG: Record<OrderStatus, { Icon: typeof Package; iconBg: string; iconColor: string; badge: string }> = {
  placed:    { Icon: Clock,         iconBg: "bg-river-50",  iconColor: "text-river",     badge: "badge-blue"   },
  accepted:  { Icon: CheckCircle2,  iconBg: "bg-river-50",  iconColor: "text-river",     badge: "badge-blue"   },
  on_way:    { Icon: Truck,         iconBg: "bg-river-50",  iconColor: "text-river",     badge: "badge-blue"   },
  delivered: { Icon: CheckCircle2,  iconBg: "bg-green-50",  iconColor: "text-success",   badge: "badge-green"  },
  done:      { Icon: CheckCircle2,  iconBg: "bg-green-50",  iconColor: "text-success",   badge: "badge-green"  },
  disputed:  { Icon: AlertTriangle, iconBg: "bg-amber-50",  iconColor: "text-amber-500", badge: "badge-orange" },
  cancelled: { Icon: XCircle,       iconBg: "bg-ink-50",    iconColor: "text-ink-400",   badge: "badge-gray"   },
};

const FILTERS: { label: string; value: string }[] = [
  { label: "All",       value: "all" },
  { label: "Active",    value: "active" },
  { label: "Completed", value: "done" },
  { label: "Disputed",  value: "disputed" },
];

export default function BuyerOrdersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Home</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">My orders</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-4">

          {/* Filter chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
            {FILTERS.map((f, i) => (
              <button
                key={f.value}
                className={`flex-shrink-0 h-9 px-4 rounded-full text-sm font-semibold border transition-fast ${
                  i === 0
                    ? "bg-river text-white border-river"
                    : "bg-white text-ink-600 border-ink-200 hover:border-river hover:text-river"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Orders */}
          {ORDERS.length === 0 ? (
            <div className="card p-10 text-center">
              <Package size={28} className="text-ink-200 mx-auto mb-3" />
              <p className="text-sm font-semibold text-ink">No orders yet</p>
              <p className="text-xs text-ink-400 mt-1 mb-5">Your orders will appear here once you place one.</p>
              <Link href="/order" className="btn-primary inline-flex">
                Find sand
                <ChevronRight size={16} className="ml-1" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {ORDERS.map((o) => {
                const cfg = STATUS_CONFIG[o.status];
                const Icon = cfg.Icon;
                const isActive = ["placed", "accepted", "on_way", "delivered"].includes(o.status);
                return (
                  <Link
                    key={o.id}
                    href={isActive ? `/order/track/${o.id}` : `/order/track/${o.id}`}
                    className="card-hover block p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.iconBg}`}>
                        <Icon size={18} className={cfg.iconColor} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-ink">{o.id}</p>
                          <span className={cfg.badge}>{o.statusLabel}</span>
                        </div>
                        <p className="text-sm text-ink-500 mt-0.5">{o.sand}</p>
                        <p className="text-xs text-ink-400 mt-0.5">
                          {o.seller} · {o.lga}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-ink-100 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs text-ink-400">Order total</p>
                        <p className="text-base font-bold text-ink">{fmt(o.amount)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-xs text-ink-400">{o.date} · {o.slot}</p>
                        <ChevronRight size={14} className="text-ink-300" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

        </div>
      </main>

    </div>
  );
}
