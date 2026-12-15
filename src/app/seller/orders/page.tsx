"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft, Clock, Truck, CheckCircle2,
  AlertTriangle, XCircle, ChevronRight, Package, Loader2
} from "lucide-react";
import SellerNav from "@/components/SellerNav";

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

type OrderStatus = "PENDING" | "PAID" | "ACCEPTED" | "ASSIGNED" | "IN_TRANSIT" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "DISPUTED";

const STATUS_CONFIG: Record<OrderStatus, { label: string; Icon: typeof Package; iconBg: string; iconColor: string; badge: string }> = {
  PENDING:   { label: "Pending payment", Icon: Clock,         iconBg: "bg-ink-50",    iconColor: "text-ink-400",   badge: "badge-gray"   },
  PAID:      { label: "New order",       Icon: Clock,         iconBg: "bg-amber-50",  iconColor: "text-amber-500", badge: "badge-orange" },
  ACCEPTED:  { label: "Accepted",        Icon: CheckCircle2,  iconBg: "bg-river-50",  iconColor: "text-river",     badge: "badge-blue"   },
  ASSIGNED:  { label: "Driver assigned", Icon: Truck,         iconBg: "bg-river-50",  iconColor: "text-river",     badge: "badge-blue"   },
  IN_TRANSIT:{ label: "On the way",      Icon: Truck,         iconBg: "bg-river-50",  iconColor: "text-river",     badge: "badge-blue"   },
  DELIVERED: { label: "Delivered",       Icon: CheckCircle2,  iconBg: "bg-green-50",  iconColor: "text-success",   badge: "badge-green"  },
  COMPLETED: { label: "Completed",       Icon: CheckCircle2,  iconBg: "bg-green-50",  iconColor: "text-success",   badge: "badge-green"  },
  CANCELLED: { label: "Cancelled",       Icon: XCircle,       iconBg: "bg-ink-50",    iconColor: "text-ink-400",   badge: "badge-gray"   },
  DISPUTED:  { label: "Disputed",        Icon: AlertTriangle, iconBg: "bg-amber-50",  iconColor: "text-amber-500", badge: "badge-orange" },
};

type Order = {
  id: string;
  reference: string;
  status: OrderStatus;
  totalAmount: number;
  deliveryLga: string;
  createdAt: string;
  items: { listing: { sandType: string }; loadType: string; quantity: number }[];
  buyer: { phone: string };
};

function sandLabel(o: Order): string {
  if (!o.items?.length) return "—";
  const type = o.items[0]?.listing?.sandType ?? "";
  const labels: Record<string, string> = { SHARP: "Sharp Sand", PLASTER: "Plaster Sand", FILLING: "Filling Sand" };
  const loads = o.items.map((i) => `${i.quantity}×${i.loadType}`).join(" + ");
  return `${labels[type] ?? type} · ${loads}`;
}

export default function SellerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState("All");

  useEffect(() => {
    fetch("/api/seller/orders")
      .then((r) => r.json())
      .then((d) => setOrders(d.orders ?? []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === "All" ? orders :
    filter === "New"      ? orders.filter((o) => o.status === "PAID") :
    filter === "Accepted" ? orders.filter((o) => ["ACCEPTED", "ASSIGNED"].includes(o.status)) :
    filter === "On way"   ? orders.filter((o) => o.status === "IN_TRANSIT") :
    filter === "Done"     ? orders.filter((o) => ["DELIVERED", "COMPLETED"].includes(o.status)) :
    filter === "Disputed" ? orders.filter((o) => o.status === "DISPUTED") :
    orders;

  const needsAction = orders.filter((o) => o.status === "PAID").length;

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/seller/dashboard" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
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

          {/* Filter chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
            {["All", "New", "Accepted", "On way", "Done", "Disputed"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-shrink-0 h-9 px-4 rounded-full text-sm font-semibold border transition-fast ${
                  filter === f
                    ? "bg-river text-white border-river"
                    : "bg-white text-ink-600 border-ink-200 hover:border-river hover:text-river"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 size={24} className="animate-spin text-river" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="card p-8 text-center">
              <Package size={28} className="text-ink-200 mx-auto mb-3" />
              <p className="text-sm font-semibold text-ink">No orders here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((o) => {
                const cfg = STATUS_CONFIG[o.status] ?? STATUS_CONFIG.PENDING;
                const Icon = cfg.Icon;
                return (
                  <Link key={o.id} href={`/seller/orders/${o.id}`} className="card-hover block p-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.iconBg}`}>
                        <Icon size={18} className={cfg.iconColor} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-ink">{o.reference}</p>
                          <span className={cfg.badge}>{cfg.label}</span>
                        </div>
                        <p className="text-sm text-ink-500 mt-0.5">{sandLabel(o)}</p>
                        <div className="flex items-center gap-1.5 mt-0.5 text-xs text-ink-400">
                          <span>{o.deliveryLga}</span>
                          <span>&middot;</span>
                          <span className="font-semibold text-ink">{fmt(Number(o.totalAmount))}</span>
                        </div>
                      </div>
                      <ChevronRight size={16} className="text-ink-300 flex-shrink-0 mt-1" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

        </div>
      </main>

      <SellerNav active="orders" />
    </div>
  );
}
