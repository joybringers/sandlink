import type { Metadata } from "next";
import Link from "next/link";
import {
  Search, SlidersHorizontal, Mountain, Building2,
  Paintbrush2, Star, Shield, MapPin, ChevronRight, Package
} from "lucide-react";

export const metadata: Metadata = { title: "Find sand" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const LGAS = [
  "All LGAs", "Abakaliki", "Ebonyi", "Izzi", "Ezza North",
  "Ezza South", "Ikwo", "Ishielu", "Ohaozara",
];

const SAND_FILTERS = ["All types", "Sharp Sand", "Plaster Sand", "Filling Sand"];

type SandListing = {
  sellerId: string;
  sellerName: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  lgas: string[];
  sand: string;
  igbo: string;
  Icon: typeof Mountain;
  price5t: number;
  price10t: number;
  minOrder: number;
  available: boolean;
  responseTime: string;
};

const LISTINGS: SandListing[] = [
  {
    sellerId: "obinna-sand",
    sellerName: "Obinna Sand Supplies",
    rating: 4.8,
    reviewCount: 61,
    verified: true,
    lgas: ["Abakaliki", "Ebonyi", "Izzi"],
    sand: "Sharp Sand",
    igbo: "Nkume Oji",
    Icon: Mountain,
    price5t: 21000,
    price10t: 36000,
    minOrder: 1,
    available: true,
    responseTime: "Under 30 min",
  },
  {
    sellerId: "mama-chioma",
    sellerName: "Mama Chioma Sand",
    rating: 4.6,
    reviewCount: 38,
    verified: true,
    lgas: ["Ebonyi", "Ezza North"],
    sand: "Sharp Sand",
    igbo: "Nkume Oji",
    Icon: Mountain,
    price5t: 20000,
    price10t: 34000,
    minOrder: 1,
    available: true,
    responseTime: "Under 1 hr",
  },
  {
    sellerId: "nwosu-materials",
    sellerName: "Nwosu Building Materials",
    rating: 4.5,
    reviewCount: 24,
    verified: true,
    lgas: ["Izzi", "Ikwo"],
    sand: "Plaster Sand",
    igbo: "Nkume Ede",
    Icon: Building2,
    price5t: 18000,
    price10t: 31000,
    minOrder: 1,
    available: true,
    responseTime: "Under 1 hr",
  },
  {
    sellerId: "grace-obi",
    sellerName: "Grace Obi Sand Supplies",
    rating: 4.3,
    reviewCount: 15,
    verified: false,
    lgas: ["Abakaliki"],
    sand: "Filling Sand",
    igbo: "Nkume Olu",
    Icon: Paintbrush2,
    price5t: 15500,
    price10t: 26000,
    minOrder: 2,
    available: true,
    responseTime: "Under 2 hrs",
  },
  {
    sellerId: "obinna-sand",
    sellerName: "Obinna Sand Supplies",
    rating: 4.8,
    reviewCount: 61,
    verified: true,
    lgas: ["Abakaliki", "Ebonyi"],
    sand: "Plaster Sand",
    igbo: "Nkume Ede",
    Icon: Building2,
    price5t: 18500,
    price10t: 32000,
    minOrder: 1,
    available: true,
    responseTime: "Under 30 min",
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={12}
          className={n <= Math.round(rating) ? "text-ochre fill-ochre" : "text-ink-200"}
        />
      ))}
    </div>
  );
}

export default function FindSandPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Sticky search header */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper py-3 space-y-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                type="search"
                placeholder="Search sand or seller&hellip;"
                className="input pl-10 h-11"
              />
            </div>
            <button className="w-11 h-11 flex items-center justify-center bg-river-50 border border-river-100 rounded-xl text-river hover:bg-river-100 transition-fast flex-shrink-0">
              <SlidersHorizontal size={18} />
            </button>
          </div>

          {/* LGA chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
            {LGAS.map((lga, i) => (
              <button
                key={lga}
                className={`flex-shrink-0 h-8 px-3.5 rounded-full text-xs font-semibold border transition-fast ${
                  i === 0
                    ? "bg-river text-white border-river"
                    : "bg-white text-ink-600 border-ink-200 hover:border-river hover:text-river"
                }`}
              >
                {lga}
              </button>
            ))}
          </div>

          {/* Sand type chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
            {SAND_FILTERS.map((f, i) => (
              <button
                key={f}
                className={`flex-shrink-0 h-8 px-3.5 rounded-full text-xs font-semibold border transition-fast ${
                  i === 0
                    ? "bg-ink text-white border-ink"
                    : "bg-white text-ink-600 border-ink-200 hover:border-ink hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 py-5 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-4">

          <p className="text-sm text-ink-500">
            <span className="font-bold text-ink">{LISTINGS.length}</span> listings found
          </p>

          {LISTINGS.map((l, idx) => (
            <Link
              key={`${l.sellerId}-${l.sand}-${idx}`}
              href={`/seller/${l.sellerId}`}
              className="card-hover block p-5"
            >
              {/* Seller row */}
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-river-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package size={15} className="text-river" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-bold text-ink truncate">{l.sellerName}</p>
                    {l.verified && <Shield size={12} className="text-river flex-shrink-0" />}
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Stars rating={l.rating} />
                    <span className="text-xs font-bold text-ink ml-1">{l.rating}</span>
                    <span className="text-xs text-ink-400">({l.reviewCount})</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-ink-500 font-medium whitespace-nowrap">{l.responseTime}</p>
                  <ChevronRight size={14} className="text-ink-300 mt-1 ml-auto" />
                </div>
              </div>

              {/* Sand row */}
              <div className="flex items-center gap-3 p-3 bg-ink-50/60 rounded-xl">
                <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                  <l.Icon size={16} className="text-river" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-ink">{l.sand}</p>
                  <p className="text-xs text-ink-400">{l.igbo} · min {l.minOrder} load</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-ink-400">from</p>
                  <p className="text-base font-black text-river">{fmt(l.price5t)}</p>
                  <p className="text-xs text-ink-400">per 5T</p>
                </div>
              </div>

              {/* LGA badges */}
              <div className="mt-3 flex items-center gap-2">
                <MapPin size={12} className="text-ink-400 flex-shrink-0" />
                <div className="flex flex-wrap gap-1.5">
                  {l.lgas.map((lga) => (
                    <span key={lga} className="badge-blue">{lga}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}

        </div>
      </main>

    </div>
  );
}
