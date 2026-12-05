import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Package, Star, Shield, ChevronRight, Search } from "lucide-react";

export const metadata: Metadata = { title: "Sellers" };

const SELLERS = [
  { id: "obinna-sand",  name: "Obinna Sand Supplies", owner: "Chike Obinna",   rating: 4.8, orders: 94,  status: "verified",  lgas: 3 },
  { id: "mama-chioma",  name: "Mama Chioma Sand",      owner: "Chioma Eze",    rating: 4.5, orders: 61,  status: "verified",  lgas: 2 },
  { id: "nkechi-sand",  name: "Nkechi Sand Enterprise",owner: "Nkechi Ilo",    rating: 4.2, orders: 38,  status: "verified",  lgas: 4 },
  { id: "ifeanyi-gravel",name: "Ifeanyi Gravel & Sand",owner: "Ifeanyi Obi",   rating: 3.9, orders: 17,  status: "pending",   lgas: 2 },
  { id: "abakaliki-snd",name: "Abakaliki Sand Co.",    owner: "Emeka Nwalo",   rating: 0,   orders: 0,   status: "pending",   lgas: 0 },
  { id: "ebonyi-snd",   name: "Ebonyi Best Sand",      owner: "Ada Offor",     rating: 4.1, orders: 29,  status: "suspended", lgas: 3 },
];

const STATUS_BADGE: Record<string, string> = {
  verified: "badge-green", pending: "badge-orange", suspended: "badge-red",
};
const STATUS_LABEL: Record<string, string> = {
  verified: "Verified", pending: "Pending", suspended: "Suspended",
};

function Stars({ rating }: { rating: number }) {
  if (!rating) return <span className="text-xs text-ink-300">No reviews</span>;
  return (
    <span className="flex items-center gap-0.5">
      {[1,2,3,4,5].map((n) => (
        <Star key={n} size={11} className={n <= Math.round(rating) ? "text-ochre fill-ochre" : "text-ink-200"} />
      ))}
      <span className="text-xs font-bold text-ink ml-1">{rating}</span>
    </span>
  );
}

const PENDING = SELLERS.filter((s) => s.status === "pending");

export default function AdminSellersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/admin/dashboard" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Sellers</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-4">

          {PENDING.length > 0 && (
            <Link href="/admin/sellers/verify" className="flex items-center gap-4 p-4 bg-amber-50 border-2 border-amber-300 rounded-2xl hover:bg-amber-100 transition-fast">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield size={18} className="text-amber-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-amber-800">{PENDING.length} application{PENDING.length > 1 ? "s" : ""} waiting for review</p>
                <p className="text-xs text-amber-700 mt-0.5">Review and approve or reject pending sellers</p>
              </div>
              <Search size={16} className="text-amber-600 flex-shrink-0" />
            </Link>
          )}

          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-300" />
            <input type="search" placeholder="Search sellers&hellip;" className="input pl-10" />
          </div>

          {/* Filter chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {["All", "Verified", "Pending", "Suspended"].map((f) => (
              <button key={f} className={`flex-shrink-0 h-8 px-4 rounded-full text-xs font-semibold transition-fast ${f === "All" ? "bg-river text-white" : "bg-white text-ink-500 border border-ink-200 hover:border-river hover:text-river"}`}>
                {f}
              </button>
            ))}
          </div>

          {/* List */}
          <div className="space-y-2">
            {SELLERS.map((s) => (
              <Link key={s.id} href={s.status === "pending" ? "/admin/sellers/verify" : `/admin/sellers/${s.id}`} className="card-hover flex items-center gap-4 p-4">
                <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Package size={16} className="text-river" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-bold text-ink">{s.name}</p>
                    {s.status === "verified" && <Shield size={12} className="text-river" />}
                    <span className={STATUS_BADGE[s.status]}>{STATUS_LABEL[s.status]}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <Stars rating={s.rating} />
                    <span className="text-xs text-ink-400">{s.orders} orders</span>
                    <span className="text-xs text-ink-400">{s.lgas} LGAs</span>
                  </div>
                </div>
                <ChevronRight size={15} className="text-ink-300 flex-shrink-0" />
              </Link>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}
