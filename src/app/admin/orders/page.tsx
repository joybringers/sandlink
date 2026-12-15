"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Package, Truck, Clock,
  CheckCircle2, AlertTriangle, XCircle,
  ChevronRight, Loader2
} from "lucide-react";

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

type OrderStatus = "PENDING" | "PAID" | "ACCEPTED" | "ASSIGNED" | "IN_TRANSIT" | "DELIVERED" | "COMPLETED" | "CANCELLED" | "DISPUTED";

const STATUS_CONFIG: Record<OrderStatus, { label: string; badge: string; Icon: typeof Clock }> = {
  PENDING:    { label: "Pending payment", badge: "badge-gray",   Icon: Clock         },
  PAID:       { label: "New",             badge: "badge-blue",   Icon: Clock         },
  ACCEPTED:   { label: "Accepted",        badge: "badge-blue",   Icon: CheckCircle2  },
  ASSIGNED:   { label: "Driver assigned", badge: "badge-orange", Icon: Truck         },
  IN_TRANSIT: { label: "On the way",      badge: "badge-orange", Icon: Truck         },
  DELIVERED:  { label: "Delivered",       badge: "badge-orange", Icon: CheckCircle2  },
  COMPLETED:  { label: "Done",            badge: "badge-green",  Icon: CheckCircle2  },
  CANCELLED:  { label: "Cancelled",       badge: "badge-gray",   Icon: XCircle       },
  DISPUTED:   { label: "Disputed",        badge: "badge-red",    Icon: AlertTriangle },
};

type Order = {
  id: string;
  reference: string;
  status: OrderStatus;
  totalAmount: number;
  deliveryLga: string;
  createdAt: string;
  items: { listing: { sandType: string; seller: { businessName: string } } }[];
  buyer: { phone: string };
};

function sandLabel(o: Order): string {
  const type = o.items?.[0]?.listing?.sandType ?? "";
  const labels: Record<string, string> = { SHARP: "Sharp Sand", PLASTER: "Plaster Sand", FILLING: "Filling Sand" };
  return labels[type] ?? type;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState("All");

  useEffect(() => {
    const params = filter === "All" ? "" : `?status=${filter}`;
    fetch(`/api/admin/orders${params}`)
      .then((r) => r.json())
      .then((d) => setOrders(d.orders ?? []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, [filter]);

  return (
    <main className="px-4 py-5 pb-16">
      <div className="page-wrapper max-w-2xl mx-auto space-y-4">

        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {["All", "Active", "Done", "Disputed", "Cancelled"].map((f) => (
            <button
              key={f}
              onClick={() => { setLoading(true); setFilter(f); }}
              className={`flex-shrink-0 h-8 px-4 rounded-full text-xs font-semibold transition-fast ${
                filter === f ? "bg-river text-white" : "bg-white text-ink-500 border border-ink-200 hover:border-river hover:text-river"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 size={22} className="animate-spin text-river" />
          </div>
        ) : orders.length === 0 ? (
          <div className="card p-8 text-center">
            <Package size={28} className="text-ink-200 mx-auto mb-3" />
            <p className="text-sm font-semibold text-ink">No orders here</p>
          </div>
        ) : (
          <div className="space-y-2">
            {orders.map((o) => {
              const cfg = STATUS_CONFIG[o.status] ?? STATUS_CONFIG.PENDING;
              const Icon = cfg.Icon;
              return (
                <Link key={o.id} href={`/admin/orders/${o.id}`} className="card-hover flex items-center gap-4 p-4">
                  <div className="w-10 h-10 bg-cream rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className={o.status === "DISPUTED" ? "text-danger" : ["COMPLETED", "DELIVERED"].includes(o.status) ? "text-success" : "text-river"} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-bold text-ink">{o.reference}</p>
                      <span className={cfg.badge}>{cfg.label}</span>
                    </div>
                    <p className="text-xs text-ink-400 mt-0.5 truncate">
                      {sandLabel(o)} &middot; {o.deliveryLga} &middot; {o.items?.[0]?.listing?.seller?.businessName ?? ""}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-bold text-ink">{fmt(Number(o.totalAmount))}</p>
                  </div>
                  <ChevronRight size={15} className="text-ink-300 flex-shrink-0" />
                </Link>
              );
            })}
          </div>
        )}

      </div>
    </main>
  );
}
