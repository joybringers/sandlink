import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Truck, Star, Shield, ChevronRight, Search } from "lucide-react";

export const metadata: Metadata = { title: "Drivers" };

const DRIVERS = [
  { id: "chukwuemeka-eze", name: "Chukwuemeka Eze", plate: "KLA 234 EBY", truck: "5T", rating: 4.7, deliveries: 42, status: "active"    },
  { id: "ikenna-nweze",    name: "Ikenna Nweze",    plate: "AKL 311 EBY", truck: "10T",rating: 4.3, deliveries: 29, status: "active"    },
  { id: "obiora-okafor",   name: "Obiora Okafor",   plate: "EBY 109 KA",  truck: "5T", rating: 4.0, deliveries: 18, status: "active"    },
  { id: "nnamdi-eze",      name: "Nnamdi Eze",      plate: "EBY 420 AK",  truck: "5T", rating: 0,   deliveries: 0,  status: "pending"   },
  { id: "emeka-ilo",       name: "Emeka Ilo",       plate: "AKL 088 EBY", truck: "10T",rating: 3.6, deliveries: 11, status: "suspended" },
];

const STATUS_BADGE: Record<string, string> = {
  active: "badge-green", pending: "badge-orange", suspended: "badge-red",
};
const STATUS_LABEL: Record<string, string> = {
  active: "Active", pending: "Pending", suspended: "Suspended",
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

export default function AdminDriversPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/admin/dashboard" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Drivers</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-4">

          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-300" />
            <input type="search" placeholder="Search drivers&hellip;" className="input pl-10" />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {["All", "Active", "Pending", "Suspended"].map((f) => (
              <button key={f} className={`flex-shrink-0 h-8 px-4 rounded-full text-xs font-semibold transition-fast ${f === "All" ? "bg-river text-white" : "bg-white text-ink-500 border border-ink-200 hover:border-river hover:text-river"}`}>
                {f}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {DRIVERS.map((d) => (
              <Link key={d.id} href={`/admin/drivers/${d.id}`} className="card-hover flex items-center gap-4 p-4">
                <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Truck size={16} className="text-river" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-bold text-ink">{d.name}</p>
                    {d.status === "active" && <Shield size={12} className="text-river" />}
                    <span className={STATUS_BADGE[d.status]}>{STATUS_LABEL[d.status]}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-ink-400">{d.plate} · {d.truck}</span>
                    <Stars rating={d.rating} />
                    <span className="text-xs text-ink-400">{d.deliveries} deliveries</span>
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
