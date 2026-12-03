import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Clock, Truck, CheckCircle2,
  AlertTriangle, XCircle, ChevronRight, Search, Package
} from "lucide-react";
import SellerNav from "@/components/SellerNav";

export const metadata: Metadata = { title: "My orders" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

type OrderStatus = "placed" | "accepted" | "on_way" | "delivered" | "done" | "disputed" | "cancelled";

const ORDERS: {
  id: string;
  buyer: string;
  sand: string;
  lga: string;
  slot: string;
  amount: number;
  payout: number;
  date: string;
  status: OrderStatus;
  statusLabel: string;
  deadline?: string;
}[] = [
  { id: "SL-2026-00848", buyer: "Chidi Okonkwo",    sand: "Sharp Sand · 1×5T",   lga: "Abakaliki",  slot: "Today PM",         amount: 21000, payout: 19740, date: "18 Nov", status: "placed",    statusLabel: "Awaiting response", deadline: "Accept by 11:30 am" },
  { id: "SL-2026-00847", buyer: "Nnamdi Ezenwachi", sand: "Sharp Sand · 1×5T",   lga: "Abakaliki",  slot: "Wed 19 Nov AM",     amount: 21000, payout: 19740, date: "17 Nov", status: "on_way",    statusLabel: "On the way" },
  { id: "SL-2026-00831", buyer: "Ngozi Ugwu",       sand: "Plaster Sand · 2×5T", lga: "Ebonyi",     slot: "16 Nov AM",        amount: 42000, payout: 39480, date: "16 Nov", status: "done",      statusLabel: "Completed" },
  { id: "SL-2026-00812", buyer: "Ifeoma Ani",        sand: "Sharp Sand · 1×5T",   lga: "Izzi",       slot: "14 Nov PM",        amount: 21000, payout: 0,     date: "14 Nov", status: "disputed",  statusLabel: "Disputed" },
  { id: "SL-2026-00794", buyer: "Sunday Nweke",      sand: "Filling Sand · 2×5T", lga: "Abakaliki",  slot: "10 Nov AM",        amount: 31000, payout: 29140, date: "10 Nov", status: "done",      statusLabel: "Completed" },
  { id: "SL-2026-00763", buyer: "Obiageli Eze",      sand: "Sharp Sand · 1×5T",   lga: "Abakaliki",  slot: "5 Nov PM",         amount: 21000, payout: 0,     date: "5 Nov",  status: "cancelled", statusLabel: "Cancelled" },
];

const STATUS_CONFIG: Record<OrderStatus, { Icon: typeof Package; iconBg: string; iconColor: string; badge: string }> = {
  placed:    { Icon: Clock,         iconBg: "bg-amber-50",  iconColor: "text-amber-500", badge: "badge-orange" },
  accepted:  { Icon: CheckCircle2,  iconBg: "bg-river-50",  iconColor: "text-river",     badge: "badge-blue"   },
  on_way:    { Icon: Truck,         iconBg: "bg-river-50",  iconColor: "text-river",     badge: "badge-blue"   },
  delivered: { Icon: CheckCircle2,  iconBg: "bg-green-50",  iconColor: "text-success",   badge: "badge-green"  },
  done:      { Icon: CheckCircle2,  iconBg: "bg-green-50",  iconColor: "text-success",   badge: "badge-green"  },
  disputed:  { Icon: AlertTriangle, iconBg: "bg-amber-50",  iconColor: "text-amber-500", badge: "badge-orange" },
  cancelled: { Icon: XCircle,       iconBg: "bg-ink-50",    iconColor: "text-ink-400",   badge: "badge-gray"   },
};

export default function SellerOrdersPage() {
  const needsAction = ORDERS.filter((o) => o.status === "placed").length;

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
            <h1 className="text-base font-bold text-ink">My orders</h1>
          </div>
          {needsAction > 0 && <span className="badge-orange">{needsAction} urgent</span>}
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-4">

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
            {["All", "New", "Accepted", "On way", "Done", "Disputed"].map((f, i) => (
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

          {/* Order list */}
          <div className="space-y-3">
            {ORDERS.map((o) => {
              const cfg = STATUS_CONFIG[o.status];
              const Icon = cfg.Icon;
              return (
                <Link
                  key={o.id}
                  href={`/seller/orders/${o.id}`}
                  className="card-hover block p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.iconBg}`}>
                      <Icon size={18} className={cfg.iconColor} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-ink">{o.id}</p>
                        {o.status === "placed" ? (
                          <span className="badge-orange">{o.deadline}</span>
                        ) : (
                          <span className={cfg.badge}>{o.statusLabel}</span>
                        )}
                      </div>
                      <p className="text-sm text-ink-500 mt-0.5">{o.sand}</p>
                      <div className="flex items-center gap-1.5 mt-0.5 text-xs text-ink-400">
                        <span>{o.buyer}</span>
                        <span>·</span>
                        <span>{o.lga}</span>
                        <span>·</span>
                        <span>{o.slot}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-ink-100 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-ink-400">Your payout</p>
                      <p className={`text-base font-bold ${o.payout > 0 ? "text-success" : "text-ink-300"}`}>
                        {o.payout > 0 ? fmt(o.payout) : "Nil"}
                      </p>
                    </div>
                    <ChevronRight size={14} className="text-ink-300" />
                  </div>
                </Link>
              );
            })}
          </div>

        </div>
      </main>

      <SellerNav active="orders" />

    </div>
  );
}
