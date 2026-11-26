import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Package, Truck, Phone, MapPin,
  CheckCircle2, AlertTriangle, XCircle,
  Clock, ChevronRight, Shield
} from "lucide-react";

export const metadata: Metadata = { title: "Admin order detail" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

type OrderStatus = "placed" | "accepted" | "on_way" | "delivered" | "done" | "cancelled" | "disputed";

const STATUS_CONFIG: Record<OrderStatus, { label: string; badge: string; Icon: typeof Clock }> = {
  placed:    { label: "Order placed", badge: "badge-blue",   Icon: Clock },
  accepted:  { label: "Accepted",     badge: "badge-blue",   Icon: CheckCircle2 },
  on_way:    { label: "On the way",   badge: "badge-orange", Icon: Truck },
  delivered: { label: "Delivered",    badge: "badge-orange", Icon: CheckCircle2 },
  done:      { label: "Completed",    badge: "badge-green",  Icon: CheckCircle2 },
  cancelled: { label: "Cancelled",    badge: "badge-gray",   Icon: XCircle },
  disputed:  { label: "Disputed",     badge: "badge-red",    Icon: AlertTriangle },
};

const ORDER = {
  id: "SL-2026-00812",
  status: "disputed" as OrderStatus,
  sand: "Sharp Sand",
  igbo: "Nkume Oji",
  loads: 2,
  truckSize: "5T",
  pricePerLoad: 21000,
  total: 42000,
  commission: 2520,
  placed: "15 Nov 2026, 9:14 am",
  deliverySlot: "15 Nov · AM",
  buyer:  { name: "Emeka Eze",        phone: "+234 802 XXX XXXX", lga: "Ebonyi" },
  seller: { name: "Mama Chioma Sand", id: "mama-chioma",   phone: "+234 806 XXX XXXX" },
  driver: { name: "Ikenna Nweze",     id: "ikenna-nweze",  phone: "+234 803 XXX XXXX", plate: "AKL 311 EBY" },
  events: [
    { label: "Order placed",          time: "9:14 am" },
    { label: "Seller accepted",       time: "9:40 am" },
    { label: "Driver picked up load", time: "10:55 am" },
    { label: "Delivery disputed",     time: "12:08 pm" },
  ],
};

export default function AdminOrderDetailPage() {
  const cfg = STATUS_CONFIG[ORDER.status];

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/admin/orders"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Orders</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink truncate">{ORDER.id}</h1>
          </div>
          <span className={cfg.badge}>{cfg.label}</span>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-28">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {/* Dispute banner */}
          {ORDER.status === "disputed" && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 border border-red-200">
              <AlertTriangle size={18} className="text-danger flex-shrink-0" />
              <div>
                <p className="text-sm font-bold text-ink">Dispute in progress</p>
                <p className="text-xs text-ink-500 mt-0.5">Payment is held in escrow. Review and resolve below.</p>
              </div>
              <Link
                href="/admin/disputes/D-049"
                className="ml-auto text-sm font-semibold text-river hover:underline flex-shrink-0"
              >
                View dispute
              </Link>
            </div>
          )}

          {/* Order summary */}
          <div className="card p-5">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-4">Order summary</p>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-ink-400">Sand type</span>
                <span className="font-semibold text-ink">{ORDER.sand} ({ORDER.igbo})</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-ink-400">Quantity</span>
                <span className="font-semibold text-ink">{ORDER.loads} × {ORDER.truckSize}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-ink-400">Price per load</span>
                <span className="font-semibold text-ink">{fmt(ORDER.pricePerLoad)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-ink-400">Delivery slot</span>
                <span className="font-semibold text-ink">{ORDER.deliverySlot}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-ink-100 space-y-2">
              <div className="flex justify-between gap-2 text-sm">
                <span className="flex items-center gap-1.5 text-ink-500">
                  <Shield size={12} className="text-river" />Order total (escrow)
                </span>
                <span className="font-bold text-ink">{fmt(ORDER.total)}</span>
              </div>
              <div className="flex justify-between gap-2 text-sm">
                <span className="text-ink-400">Platform commission (6%)</span>
                <span className="font-semibold text-success">{fmt(ORDER.commission)}</span>
              </div>
            </div>
          </div>

          {/* Parties */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Parties</h2>
            </div>
            <div className="divide-y divide-ink-100">
              {/* Buyer */}
              <div className="px-5 py-4 flex items-center gap-4">
                <div className="w-9 h-9 bg-cream rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-black text-river">{ORDER.buyer.name[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-ink">{ORDER.buyer.name}</p>
                  <p className="text-xs text-ink-400 mt-0.5">Buyer · {ORDER.buyer.lga}</p>
                </div>
                <a href={`tel:${ORDER.buyer.phone}`} className="flex items-center gap-1 text-sm font-semibold text-river hover:underline flex-shrink-0">
                  <Phone size={13} />Call
                </a>
              </div>
              {/* Seller */}
              <Link href={`/admin/sellers/${ORDER.seller.id}`} className="px-5 py-4 flex items-center gap-4 hover:bg-ink-50 transition-fast">
                <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Package size={15} className="text-river" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-ink">{ORDER.seller.name}</p>
                  <p className="text-xs text-ink-400 mt-0.5">Seller</p>
                </div>
                <ChevronRight size={14} className="text-ink-300" />
              </Link>
              {/* Driver */}
              <Link href={`/admin/drivers/${ORDER.driver.id}`} className="px-5 py-4 flex items-center gap-4 hover:bg-ink-50 transition-fast">
                <div className="w-9 h-9 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Truck size={15} className="text-ink-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-ink">{ORDER.driver.name}</p>
                  <p className="text-xs text-ink-400 mt-0.5">Driver · {ORDER.driver.plate}</p>
                </div>
                <ChevronRight size={14} className="text-ink-300" />
              </Link>
            </div>
          </div>

          {/* Timeline */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-4">Order timeline</h2>
            <div className="space-y-3">
              {ORDER.events.map((e, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-river flex-shrink-0 mt-0.5" />
                    {i < ORDER.events.length - 1 && <div className="w-px flex-1 bg-ink-100 my-1 min-h-[16px]" />}
                  </div>
                  <div className="flex-1 pb-1">
                    <p className="text-sm font-semibold text-ink">{e.label}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{e.time}</p>
                  </div>
                </div>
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
            Cancel order
          </button>
          <button className="flex-1 h-12 flex items-center justify-center gap-2 bg-river text-white font-semibold rounded-2xl hover:bg-river-700 transition-fast text-sm">
            <CheckCircle2 size={16} />
            Force complete
          </button>
        </div>
      </div>

    </div>
  );
}
