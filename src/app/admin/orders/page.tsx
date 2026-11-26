import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Package, Truck, Clock,
  CheckCircle2, AlertTriangle, XCircle,
  Search, ChevronRight
} from "lucide-react";

export const metadata: Metadata = { title: "Orders" };

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

type OrderStatus = "placed" | "accepted" | "on_way" | "delivered" | "done" | "cancelled" | "disputed";

const STATUS_CONFIG: Record<OrderStatus, { label: string; badge: string; Icon: typeof Clock }> = {
  placed:    { label: "New",        badge: "badge-blue",   Icon: Clock },
  accepted:  { label: "Accepted",   badge: "badge-blue",   Icon: CheckCircle2 },
  on_way:    { label: "On the way", badge: "badge-orange", Icon: Truck },
  delivered: { label: "Delivered",  badge: "badge-orange", Icon: CheckCircle2 },
  done:      { label: "Done",       badge: "badge-green",  Icon: CheckCircle2 },
  cancelled: { label: "Cancelled",  badge: "badge-gray",   Icon: XCircle },
  disputed:  { label: "Disputed",   badge: "badge-red",    Icon: AlertTriangle },
};

const ORDERS = [
  { id: "SL-2026-00831", sand: "Sharp Sand",   status: "done"      as OrderStatus, total: 42000, buyer: "Ebonyi",    seller: "Obinna Sand Supplies", date: "18 Nov" },
  { id: "SL-2026-00830", sand: "Plaster Sand", status: "on_way"    as OrderStatus, total: 36000, buyer: "Abakaliki", seller: "Mama Chioma Sand",     date: "18 Nov" },
  { id: "SL-2026-00829", sand: "Filling Sand", status: "accepted"  as OrderStatus, total: 28000, buyer: "Izzi",      seller: "Nkechi Sand Enterprise",date: "18 Nov" },
  { id: "SL-2026-00812", sand: "Sharp Sand",   status: "disputed"  as OrderStatus, total: 42000, buyer: "Ebonyi",    seller: "Mama Chioma Sand",     date: "15 Nov" },
  { id: "SL-2026-00805", sand: "Sharp Sand",   status: "done"      as OrderStatus, total: 21000, buyer: "Ikwo",      seller: "Obinna Sand Supplies", date: "15 Nov" },
  { id: "SL-2026-00799", sand: "Plaster Sand", status: "disputed"  as OrderStatus, total: 54000, buyer: "Ezza North",seller: "Nkechi Sand Enterprise",date: "13 Nov" },
  { id: "SL-2026-00791", sand: "Filling Sand", status: "cancelled" as OrderStatus, total: 14000, buyer: "Ohaukwu",   seller: "Mama Chioma Sand",     date: "12 Nov" },
];

export default function AdminOrdersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/admin/dashboard" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Orders</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-4">

          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-300" />
            <input type="search" placeholder="Search by order ID&hellip;" className="input pl-10" />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {["All", "Active", "Done", "Disputed", "Cancelled"].map((f) => (
              <button key={f} className={`flex-shrink-0 h-8 px-4 rounded-full text-xs font-semibold transition-fast ${f === "All" ? "bg-river text-white" : "bg-white text-ink-500 border border-ink-200 hover:border-river hover:text-river"}`}>
                {f}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {ORDERS.map((o) => {
              const cfg = STATUS_CONFIG[o.status];
              const Icon = cfg.Icon;
              return (
                <Link key={o.id} href={`/admin/orders/${o.id}`} className="card-hover flex items-center gap-4 p-4">
                  <div className="w-10 h-10 bg-cream rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className={o.status === "disputed" ? "text-danger" : o.status === "done" ? "text-success" : "text-river"} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-bold text-ink">{o.id}</p>
                      <span className={cfg.badge}>{cfg.label}</span>
                    </div>
                    <p className="text-xs text-ink-400 mt-0.5 truncate">{o.sand} · {o.buyer} · {o.seller}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-bold text-ink">{fmt(o.total)}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{o.date}</p>
                  </div>
                  <ChevronRight size={15} className="text-ink-300 flex-shrink-0" />
                </Link>
              );
            })}
          </div>

        </div>
      </main>
    </div>
  );
}
