import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Truck, Phone, MapPin,
  CheckCircle2, XCircle, Star,
  ChevronRight, AlertTriangle, Shield
} from "lucide-react";

export const metadata: Metadata = { title: "Driver detail" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const DRIVER = {
  id: "chukwuemeka-eze",
  name: "Chukwuemeka Eze",
  phone: "+234 803 XXX XXXX",
  plate: "KLA 234 EBY",
  truckType: "5-tonne",
  lga: "Abakaliki",
  memberSince: "August 2026",
  status: "active" as const,
  verified: true,
  deliveriesCompleted: 42,
  totalEarned: 58800,
  rating: 4.7,
  reviewCount: 38,
  docs: [
    { label: "Driver’s licence",          status: "approved" as const },
    { label: "Vehicle registration",           status: "approved" as const },
    { label: "Passport photograph",            status: "approved" as const },
    { label: "NIN / National ID",              status: "approved" as const },
  ],
  recentDeliveries: [
    { orderId: "SL-2026-00831", date: "18 Nov 2026", status: "done",     earnings: 2800 },
    { orderId: "SL-2026-00819", date: "17 Nov 2026", status: "done",     earnings: 2800 },
    { orderId: "SL-2026-00805", date: "15 Nov 2026", status: "done",     earnings: 1400 },
    { orderId: "SL-2026-00791", date: "13 Nov 2026", status: "cancelled",earnings: 0 },
  ],
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={13} className={n <= Math.round(rating) ? "text-ochre fill-ochre" : "text-ink-200"} />
      ))}
    </div>
  );
}

export default function AdminDriverDetailPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/admin/drivers"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Drivers</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink truncate">{DRIVER.name}</h1>
          </div>
          <span className={DRIVER.status === "active" ? "badge-green" : "badge-red"}>
            {DRIVER.status === "active" ? "Active" : "Suspended"}
          </span>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper max-w-2xl mx-auto space-y-6">

          {/* Profile card */}
          <div className="card p-5">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-river-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Truck size={24} className="text-river" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-lg font-bold text-ink">{DRIVER.name}</p>
                  {DRIVER.verified && <Shield size={14} className="text-river flex-shrink-0" />}
                </div>
                <p className="text-sm text-ink-500 mt-0.5">{DRIVER.truckType} · {DRIVER.plate}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <Stars rating={DRIVER.rating} />
                  <span className="text-sm font-bold text-ink">{DRIVER.rating}</span>
                  <span className="text-sm text-ink-400">({DRIVER.reviewCount})</span>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-ink-100 grid grid-cols-3 gap-3">
              {[
                { label: "Deliveries",   value: String(DRIVER.deliveriesCompleted) },
                { label: "Total earned", value: fmt(DRIVER.totalEarned) },
                { label: "Member since", value: DRIVER.memberSince },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-xs text-ink-400">{s.label}</p>
                  <p className="text-sm font-bold text-ink mt-0.5">{s.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact & location */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Contact</h2>
            </div>
            <div className="divide-y divide-ink-100">
              <div className="px-5 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Phone size={15} className="text-ink-400" />
                  <span className="text-sm font-semibold text-ink">{DRIVER.phone}</span>
                </div>
                <a href={`tel:${DRIVER.phone}`} className="text-sm font-semibold text-river hover:underline">Call</a>
              </div>
              <div className="px-5 py-4 flex items-center gap-3">
                <MapPin size={15} className="text-ink-400 flex-shrink-0" />
                <span className="text-sm text-ink">Base LGA: <span className="font-semibold">{DRIVER.lga}</span></span>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Verification documents</h2>
            </div>
            <div className="divide-y divide-ink-100">
              {DRIVER.docs.map((d) => (
                <div key={d.label} className="px-5 py-3.5 flex items-center gap-3">
                  {d.status === "approved" ? (
                    <CheckCircle2 size={16} className="text-success flex-shrink-0" />
                  ) : (
                    <XCircle size={16} className="text-danger flex-shrink-0" />
                  )}
                  <p className="text-sm text-ink flex-1">{d.label}</p>
                  <span className={d.status === "approved" ? "badge-green" : "badge-red"}>
                    {d.status === "approved" ? "Approved" : "Rejected"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent deliveries */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">Recent deliveries</h2>
              <Link href="/admin/orders" className="text-xs font-semibold text-river hover:underline">All</Link>
            </div>
            <div className="divide-y divide-ink-100">
              {DRIVER.recentDeliveries.map((d) => (
                <Link
                  key={d.orderId}
                  href={`/admin/orders/${d.orderId}`}
                  className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-ink-50 transition-fast"
                >
                  <div>
                    <p className="text-sm font-bold text-ink">{d.orderId}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{d.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {d.status === "cancelled" ? (
                      <span className="badge-gray">Cancelled</span>
                    ) : (
                      <p className="text-sm font-bold text-success">{fmt(d.earnings)}</p>
                    )}
                    {d.status === "disputed" && <AlertTriangle size={14} className="text-amber-500" />}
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
            Suspend driver
          </button>
          <button className="flex-1 h-12 flex items-center justify-center gap-2 bg-river text-white font-semibold rounded-2xl hover:bg-river-700 transition-fast text-sm">
            <Phone size={16} />
            Call driver
          </button>
        </div>
      </div>

    </div>
  );
}
