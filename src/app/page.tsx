"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Star, Package, ArrowRight,
  Mountain, Waves, Layers, CheckCircle2,
  MapPin, Truck, Shield, Phone, User,
} from "lucide-react";
import BuyerNav from "@/components/BuyerNav";

type SandFilter = "all" | "sharp" | "plaster" | "filling";

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

const SAND_NAV: { key: SandFilter; label: string; Icon: typeof Package }[] = [
  { key: "all",     label: "All listings",  Icon: Package },
  { key: "sharp",   label: "Sharp Sand",    Icon: Mountain },
  { key: "plaster", label: "Plaster Sand",  Icon: Waves },
  { key: "filling", label: "Filling Sand",  Icon: Layers },
];

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

const SAND_ICON: Record<string, typeof Package> = {
  sharp: Mountain, plaster: Waves, filling: Layers,
};

const SAND_BG: Record<string, string> = {
  sharp:   "bg-gradient-to-br from-sand-200 to-sand-300",
  plaster: "bg-gradient-to-br from-sand-100 to-sand-200",
  filling: "bg-gradient-to-br from-cream-300 to-sand-100",
};

const LISTINGS: {
  id: string; seller: string; type: "sharp" | "plaster" | "filling";
  sand: string; lga: string; price5t: number; price10t: number;
  rating: number; reviews: number; verified: boolean;
}[] = [
  { id: "1", seller: "Obinna Sand Supplies",      type: "sharp",   sand: "Sharp Sand",   lga: "Abakaliki",    price5t: 21000, price10t: 36000, rating: 4.8, reviews: 61, verified: true  },
  { id: "2", seller: "Mama Chioma Sand",            type: "sharp",   sand: "Sharp Sand",   lga: "Ebonyi",       price5t: 20000, price10t: 34000, rating: 4.6, reviews: 38, verified: true  },
  { id: "3", seller: "Nwosu Building Materials",    type: "plaster", sand: "Plaster Sand", lga: "Izzi",         price5t: 18000, price10t: 31000, rating: 4.5, reviews: 24, verified: false },
  { id: "4", seller: "Grace Obi Sand Enterprises",  type: "filling", sand: "Filling Sand", lga: "Abakaliki",    price5t: 14000, price10t: 24000, rating: 4.3, reviews: 17, verified: true  },
  { id: "5", seller: "Eze Sand & Aggregates",       type: "sharp",   sand: "Sharp Sand",   lga: "Ezza North",   price5t: 22000, price10t: 38000, rating: 4.7, reviews: 44, verified: true  },
  { id: "6", seller: "Okonkwo Sand Co.",             type: "plaster", sand: "Plaster Sand", lga: "Ikwo",         price5t: 17500, price10t: 30000, rating: 4.2, reviews: 12, verified: false },
  { id: "7", seller: "Nnanna Sand Supply",           type: "filling", sand: "Filling Sand", lga: "Ishielu",      price5t: 13500, price10t: 23000, rating: 4.4, reviews: 29, verified: true  },
  { id: "8", seller: "Bright Aggregate Ltd",         type: "sharp",   sand: "Sharp Sand",   lga: "Afikpo North", price5t: 23000, price10t: 40000, rating: 4.9, reviews: 83, verified: true  },
  { id: "9", seller: "Chika Sand Merchants",         type: "plaster", sand: "Plaster Sand", lga: "Onicha",       price5t: 16000, price10t: 28000, rating: 4.1, reviews: 9,  verified: false },
  { id: "10", seller: "Ugwu Sand Depot",             type: "filling", sand: "Filling Sand", lga: "Ebonyi",       price5t: 13000, price10t: 22000, rating: 4.5, reviews: 33, verified: true  },
  { id: "11", seller: "Ikenna Premium Sand",         type: "sharp",   sand: "Sharp Sand",   lga: "Afikpo South", price5t: 24000, price10t: 41000, rating: 4.7, reviews: 56, verified: true  },
  { id: "12", seller: "Amaka Building Supplies",    type: "plaster", sand: "Plaster Sand", lga: "Ezza South",   price5t: 17000, price10t: 29000, rating: 4.0, reviews: 8,  verified: false },
];

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={10} className={n <= Math.round(rating) ? "text-ochre fill-ochre" : "text-ink-200"} />
      ))}
    </span>
  );
}

export default function BuyerHomePage() {
  const [sand, setSand] = useState<SandFilter>("all");
  const [lga,  setLga]  = useState("All LGAs");
  const [sort, setSort] = useState("best");

  let filtered = LISTINGS.filter((l) => {
    const sandOk = sand === "all" || l.type === sand;
    const lgaOk  = lga === "All LGAs" || l.lga === lga;
    return sandOk && lgaOk;
  });

  if (sort === "low")    filtered = [...filtered].sort((a, b) => a.price5t - b.price5t);
  if (sort === "high")   filtered = [...filtered].sort((a, b) => b.price5t - a.price5t);
  if (sort === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Sticky top header */}
      <header className="sticky top-0 z-40 bg-river shadow-sm">
        <div className="max-w-screen-xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-7 h-7 bg-white/15 rounded-lg flex items-center justify-center">
              <Package size={14} className="text-white" />
            </div>
            <span className="text-white font-black tracking-tight text-base hidden sm:block">SandLink</span>
          </Link>

          <div className="flex-1 relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              placeholder="Search seller or LGA..."
              className="w-full h-9 pl-9 pr-3 text-sm bg-white rounded-xl border-0 outline-none text-ink placeholder:text-ink-300"
            />
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 text-river-100 text-xs">
              <Shield size={12} className="text-river-200" />
              <span>Escrow protected</span>
            </div>
            <Link
              href="/sign-in"
              className="flex items-center gap-1.5 h-8 px-3 bg-white/15 hover:bg-white/25 text-white text-xs font-semibold rounded-xl transition-fast"
            >
              <User size={13} />
              Sign in
            </Link>
          </div>
        </div>
      </header>

      {/* Page body */}
      <div className="flex flex-1 max-w-screen-xl mx-auto w-full">

        {/* ---- Sidebar (desktop only) ---- */}
        <aside className="hidden md:flex flex-col w-56 flex-shrink-0 border-r border-ink-100 py-5 px-3 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto bg-white">

          <p className="text-[10px] font-black text-ink-400 uppercase tracking-widest px-3 mb-2">Browse</p>
          <nav className="space-y-0.5 mb-5">
            {SAND_NAV.map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => setSand(key)}
                className={`w-full flex items-center gap-3 h-10 px-3 rounded-xl text-sm font-semibold transition-fast text-left ${
                  sand === key
                    ? "bg-river text-white"
                    : "text-ink-600 hover:bg-ink-100"
                }`}
              >
                <Icon size={16} className={sand === key ? "text-white" : "text-ink-400"} />
                {label}
              </button>
            ))}
          </nav>

          <p className="text-[10px] font-black text-ink-400 uppercase tracking-widest px-3 mb-2">Your LGA</p>
          <div className="space-y-0.5 mb-5">
            {["All LGAs", ...LGAS].map((l) => (
              <button
                key={l}
                onClick={() => setLga(l)}
                className={`w-full flex items-center gap-2 h-9 px-3 rounded-xl text-xs font-semibold transition-fast text-left ${
                  lga === l
                    ? "bg-river-50 text-river"
                    : "text-ink-600 hover:bg-ink-50"
                }`}
              >
                {lga === l && <div className="w-1.5 h-1.5 rounded-full bg-river flex-shrink-0" />}
                {l}
              </button>
            ))}
          </div>

          <div className="mt-auto space-y-1 pt-4 border-t border-ink-100">
            <p className="text-[10px] font-black text-ink-400 uppercase tracking-widest px-3 mb-2">Join us</p>
            <Link href="/seller/register" className="flex items-center gap-2.5 h-10 px-3 rounded-xl text-sm font-semibold text-ink-600 hover:bg-ink-100 transition-fast">
              <Package size={15} className="text-ink-400" />
              Sell sand
            </Link>
            <Link href="/driver/register" className="flex items-center gap-2.5 h-10 px-3 rounded-xl text-sm font-semibold text-ink-600 hover:bg-ink-100 transition-fast">
              <Truck size={15} className="text-ink-400" />
              Drive for us
            </Link>
            <Link href="/support" className="flex items-center gap-2.5 h-10 px-3 rounded-xl text-sm font-semibold text-ink-600 hover:bg-ink-100 transition-fast">
              <Phone size={15} className="text-ink-400" />
              Support
            </Link>
          </div>
        </aside>

        {/* ---- Main content ---- */}
        <main className="flex-1 min-w-0 px-4 py-5 pb-28">

          {/* Mobile filter chips */}
          <div className="md:hidden flex gap-2 overflow-x-auto -mx-4 px-4 pb-1 mb-4">
            {SAND_NAV.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setSand(key)}
                className={`flex-shrink-0 h-8 px-4 rounded-full text-xs font-semibold border transition-fast ${
                  sand === key
                    ? "bg-river text-white border-river"
                    : "bg-white text-ink-600 border-ink-200 hover:border-river"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Result bar */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-ink-500">
                <span className="font-bold text-ink">{filtered.length}</span> listings
                {lga !== "All LGAs" && <span className="text-ink-400"> in {lga}</span>}
              </p>
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-xs font-semibold text-ink-600 bg-white border border-ink-200 rounded-lg h-8 px-2 outline-none cursor-pointer"
            >
              <option value="best">Best match</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="rating">Highest rated</option>
            </select>
          </div>

          {/* Listing grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <Package size={28} className="text-ink-200 mx-auto mb-3" />
              <p className="text-sm font-semibold text-ink">No listings found</p>
              <p className="text-xs text-ink-400 mt-1">Try a different filter or LGA.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              {filtered.map((l) => {
                const Icon = SAND_ICON[l.type];
                return (
                  <Link key={l.id} href={`/seller/${l.id}`} className="card-hover overflow-hidden block group">
                    {/* Photo area */}
                    <div className={`h-36 ${SAND_BG[l.type]} flex items-center justify-center relative`}>
                      <Icon size={44} className="text-sand-700/25" />
                      {l.verified && (
                        <div className="absolute top-2 left-2 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded-full">
                          <CheckCircle2 size={9} className="text-river" />
                          <span className="text-[9px] font-bold text-river uppercase tracking-wide">Verified</span>
                        </div>
                      )}
                      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-fast">
                        <div className="bg-river text-white text-[10px] font-bold px-2 py-1 rounded-lg">
                          Order
                        </div>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-3">
                      <p className="text-base font-black text-ink leading-none">{fmt(l.price5t)}</p>
                      <p className="text-[10px] text-ink-400 mb-2">/ 5T &nbsp;·&nbsp; {fmt(l.price10t)} / 10T</p>
                      <p className="text-xs font-bold text-ink leading-tight truncate">{l.seller}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin size={9} className="text-ink-400 flex-shrink-0" />
                        <span className="text-[10px] text-ink-400 truncate">{l.lga}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1.5">
                        <Stars rating={l.rating} />
                        <span className="text-[10px] font-semibold text-ink-500">{l.rating}</span>
                        <span className="text-[10px] text-ink-400">({l.reviews})</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Bottom CTA cards */}
          <div className="mt-10 grid grid-cols-2 gap-3">
            <Link href="/seller/register" className="card p-4 flex flex-col gap-2.5 hover:border-river hover:border transition-fast">
              <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center">
                <Package size={16} className="text-river" />
              </div>
              <div>
                <p className="text-sm font-bold text-ink">Sell sand</p>
                <p className="text-xs text-ink-400 mt-0.5 leading-relaxed">Join as a verified seller and reach buyers across Ebonyi.</p>
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-river mt-auto">Register <ArrowRight size={11} /></span>
            </Link>
            <Link href="/driver/register" className="card p-4 flex flex-col gap-2.5 hover:border-river hover:border transition-fast">
              <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center">
                <Truck size={16} className="text-river" />
              </div>
              <div>
                <p className="text-sm font-bold text-ink">Drive for us</p>
                <p className="text-xs text-ink-400 mt-0.5 leading-relaxed">Earn delivering sand across Ebonyi State.</p>
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-river mt-auto">Apply <ArrowRight size={11} /></span>
            </Link>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center border-t border-ink-100 pt-6">
            <p className="text-xs text-ink-400">&copy; 2026 ELMORIL LTD. All rights reserved.</p>
            <div className="flex justify-center gap-5 mt-2">
              {["Terms", "Privacy", "Support"].map((l) => (
                <Link key={l} href={`/${l.toLowerCase()}`} className="text-xs text-ink-400 hover:text-river transition-fast">{l}</Link>
              ))}
            </div>
          </div>

        </main>
      </div>

      <BuyerNav active="home" />
    </div>
  );
}
