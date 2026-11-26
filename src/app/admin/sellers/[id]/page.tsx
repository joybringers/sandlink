import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Shield, Phone, MapPin,
  Clock, Star, CheckCircle2, XCircle,
  AlertTriangle, ChevronRight, Package
} from "lucide-react";

export const metadata: Metadata = { title: "Seller detail" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const SELLER = {
  id: "obinna-sand",
  businessName: "Obinna Sand Supplies",
  ownerName: "Obinna Okeke",
  phone: "+234 801 XXX XXXX",
  lgas: ["Abakaliki", "Ebonyi", "Izzi"],
  memberSince: "July 2026",
  status: "verified" as const,
  ordersCompleted: 94,
  totalRevenue: 1980000,
  rating: 4.8,
  reviewCount: 61,
  about: "We supply quality sharp sand, plaster sand and filling sand sourced directly from approved quarries.",
  docs: [
    { label: "NIN / National ID",         status: "approved" as const },
    { label: "CAC registration",          status: "approved" as const },
    { label: "Site photograph",           status: "approved" as const },
    { label: "Bank account verification", status: "approved" as const },
  ],
  listings: [
    { sand: "Sharp Sand",   price5t: 21000, price10t: 36000, available: true },
    { sand: "Plaster Sand", price5t: 18500, price10t: 32000, available: true },
    { sand: "Filling Sand", price5t: 16500, price10t: 28000, available: false },
  ],
  recentOrders: [
    { id: "SL-2026-00847", status: "on_way",  date: "17 Nov 2026", amount: 21000 },
    { id: "SL-2026-00831", status: "done",    date: "16 Nov 2026", amount: 42000 },
    { id: "SL-2026-00812", status: "disputed",date: "14 Nov 2026", amount: 21000 },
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

export default function AdminSellerDetailPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/admin/sellers"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Sellers</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink truncate">{SELLER.businessName}</h1>
          </div>
          <span className="badge-green">Verified</span>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper max-w-2xl mx-auto space-y-6">

          {/* Profile card */}
          <div className="card p-5">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-river-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Package size={24} className="text-river" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-lg font-bold text-ink">{SELLER.businessName}</p>
                  <Shield size={15} className="text-river flex-shrink-0" />
                </div>
                <p className="text-sm text-ink-500 mt-0.5">{SELLER.ownerName}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <Stars rating={SELLER.rating} />
                  <span className="text-sm font-bold text-ink">{SELLER.rating}</span>
                  <span className="text-sm text-ink-400">({SELLER.reviewCount})</span>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-ink-100 grid grid-cols-3 gap-3">
              {[
                { label: "Orders done",  value: String(SELLER.ordersCompleted) },
                { label: "Total revenue", value: fmt(SELLER.totalRevenue) },
                { label: "Member since", value: SELLER.memberSince },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-xs text-ink-400">{s.label}</p>
                  <p className="text-sm font-bold text-ink mt-0.5">{s.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Contact</h2>
            </div>
            <div className="divide-y divide-ink-100">
              <div className="px-5 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Phone size={15} className="text-ink-400" />
                  <span className="text-sm font-semibold text-ink">{SELLER.phone}</span>
                </div>
                <a href={`tel:${SELLER.phone}`} className="text-sm font-semibold text-river hover:underline">Call</a>
              </div>
              <div className="px-5 py-4 flex items-start gap-3">
                <MapPin size={15} className="text-ink-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-ink-400 mb-1">Covers</p>
                  <div className="flex flex-wrap gap-1.5">
                    {SELLER.lgas.map((l) => (
                      <span key={l} className="badge-blue">{l}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Verification documents</h2>
            </div>
            <div className="divide-y divide-ink-100">
              {SELLER.docs.map((d) => (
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
            <div className="px-5 py-3.5 border-t border-ink-100">
              <Link
                href={`/admin/sellers/verify?ref=${SELLER.id}`}
                className="flex items-center justify-between gap-2 text-sm font-semibold text-river hover:underline"
              >
                Review documents again
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>

          {/* Listings */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Listings</h2>
            </div>
            <div className="divide-y divide-ink-100">
              {SELLER.listings.map((l) => (
                <div key={l.sand} className="px-5 py-3.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-ink">{l.sand}</p>
                    <p className="text-xs text-ink-400 mt-0.5">5T: {fmt(l.price5t)} · 10T: {fmt(l.price10t)}</p>
                  </div>
                  <span className={l.available ? "badge-green" : "badge-gray"}>
                    {l.available ? "Active" : "Paused"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent orders */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">Recent orders</h2>
              <Link href="/admin/orders" className="text-xs font-semibold text-river hover:underline">All orders</Link>
            </div>
            <div className="divide-y divide-ink-100">
              {SELLER.recentOrders.map((o) => (
                <Link
                  key={o.id}
                  href={`/admin/orders/${o.id}`}
                  className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-ink-50 transition-fast"
                >
                  <div>
                    <p className="text-sm font-bold text-ink">{o.id}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{o.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-ink">{fmt(o.amount)}</p>
                    {o.status === "disputed" && <AlertTriangle size={14} className="text-amber-500" />}
                    <ChevronRight size={14} className="text-ink-300" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* About */}
          <div className="card p-5">
            <h2 className="text-sm font-bold text-ink mb-2">About</h2>
            <p className="text-sm text-ink-700 leading-relaxed">{SELLER.about}</p>
          </div>

        </div>
      </main>

      {/* Admin actions */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-2xl mx-auto flex gap-3">
          <button className="flex-1 h-12 flex items-center justify-center gap-2 border-2 border-danger text-danger font-semibold rounded-2xl hover:bg-red-50 transition-fast text-sm">
            <XCircle size={16} />
            Suspend
          </button>
          <Link
            href={`/seller/${SELLER.id}`}
            className="flex-1 h-12 flex items-center justify-center gap-2 bg-river text-white font-semibold rounded-2xl hover:bg-river-700 transition-fast text-sm"
          >
            <Clock size={16} />
            Public profile
          </Link>
        </div>
      </div>

    </div>
  );
}
