"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Star, Package, ArrowRight,
  Mountain, Waves, Layers, CheckCircle2,
  MapPin, Truck, Shield, Phone, User,
} from "lucide-react";
import BuyerNav from "@/components/BuyerNav";
import { Logo } from "@/components/ui/Logo";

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
    <div className="min-h-screen flex flex-col bg-[#f4f7fa]">

      {/* Sticky top header */}
      <header className="sticky top-0 z-40 bg-white" style={{ borderBottom: "0.5px solid #e2e8f0" }}>
        <div className="max-w-screen-xl mx-auto px-5 h-[3.6rem] flex items-center gap-4">
          <Link href="/" className="flex-shrink-0 hidden lg:block">
            <Logo variant="dark" size="sm" />
          </Link>
          <Link href="/" className="flex-shrink-0 lg:hidden">
            <Logo variant="mark" size="sm" />
          </Link>

          <div className="flex-1 relative max-w-md">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              placeholder="Search seller or LGA..."
              className="w-full h-9 pl-9 pr-3 text-sm bg-[#f4f7fa] rounded-xl border border-[#e2e8f0] outline-none text-ink placeholder:text-ink-400 focus:border-river focus:bg-white transition-fast"
            />
          </div>

          <div className="flex items-center gap-3 flex-shrink-0 ml-auto">
            <div className="hidden sm:flex items-center gap-1.5 text-ink-400 text-xs">
              <Shield size={12} />
              <span>Escrow protected</span>
            </div>
            <Link
              href="/sign-in"
              className="flex items-center gap-1.5 h-8 px-3 bg-river text-white text-xs font-semibold rounded-lg hover:bg-river/90 transition-fast"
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
        <aside className="hidden md:flex flex-col w-[220px] flex-shrink-0 py-5 px-3 sticky top-[3.6rem] h-[calc(100vh-3.6rem)] overflow-y-auto bg-[#071428]">

          <p className="text-[0.66rem] font-bold text-[#5a7fa8] uppercase tracking-[0.1em] px-3.5 pb-1 mb-0.5">Browse</p>
          <nav className="space-y-0.5 mb-5">
            {SAND_NAV.map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => setSand(key)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[0.45rem] text-[0.88rem] font-semibold transition-colors text-left ${
                  sand === key
                    ? "bg-river text-white"
                    : "text-[#a8c5e8] hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <Icon size={16} className="flex-shrink-0" />
                {label}
              </button>
            ))}
          </nav>

          <p className="text-[0.66rem] font-bold text-[#5a7fa8] uppercase tracking-[0.1em] px-3.5 pb-1 mb-0.5">Your LGA</p>
          <div className="space-y-0.5 mb-5">
            {["All LGAs", ...LGAS].map((l) => (
              <button
                key={l}
                onClick={() => setLga(l)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-[0.45rem] text-[0.82rem] font-semibold transition-colors text-left ${
                  lga === l
                    ? "bg-river text-white"
                    : "text-[#a8c5e8] hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="mt-auto space-y-0.5 pt-4" style={{ borderTop: "0.5px solid rgba(255,255,255,0.08)" }}>
            <p className="text-[0.66rem] font-bold text-[#5a7fa8] uppercase tracking-[0.1em] px-3.5 pb-1 mb-0.5">Join us</p>
            <Link href="/seller/register" className="flex items-center gap-3 px-3.5 py-2.5 rounded-[0.45rem] text-[0.88rem] font-semibold text-[#a8c5e8] hover:bg-white/[0.06] hover:text-white transition-colors">
              <Package size={15} className="flex-shrink-0" />
              Sell sand
            </Link>
            <Link href="/driver/register" className="flex items-center gap-3 px-3.5 py-2.5 rounded-[0.45rem] text-[0.88rem] font-semibold text-[#a8c5e8] hover:bg-white/[0.06] hover:text-white transition-colors">
              <Truck size={15} className="flex-shrink-0" />
              Drive for us
            </Link>
            <Link href="/support" className="flex items-center gap-3 px-3.5 py-2.5 rounded-[0.45rem] text-[0.88rem] font-semibold text-[#a8c5e8] hover:bg-white/[0.06] hover:text-white transition-colors">
              <Phone size={15} className="flex-shrink-0" />
              Support
            </Link>
          </div>
        </aside>

        {/* ---- Main content ---- */}
        <main className="flex-1 min-w-0 px-5 py-5 pb-28">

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
            <p className="text-[0.85rem] text-[#64748b]">
              <span className="font-bold text-[#071428]">{filtered.length}</span> listings
              {lga !== "All LGAs" && <span> in {lga}</span>}
            </p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-xs font-semibold text-[#071428] bg-white border border-[#e2e8f0] rounded-lg h-8 px-2 outline-none cursor-pointer"
            >
              <option value="best">Best match</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="rating">Highest rated</option>
            </select>
          </div>

          {/* Listing grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-[#e2e8f0]">
              <Package size={28} className="text-ink-200 mx-auto mb-3" />
              <p className="text-sm font-semibold text-ink">No listings found</p>
              <p className="text-xs text-ink-400 mt-1">Try a different filter or LGA.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              {filtered.map((l) => {
                const Icon = SAND_ICON[l.type];
                return (
                  <Link
                    key={l.id}
                    href={`/seller/${l.id}`}
                    className="bg-white rounded-xl border border-[#e2e8f0] overflow-hidden block group hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
                  >
                    {/* Photo area */}
                    <div className={`h-32 ${SAND_BG[l.type]} flex items-center justify-center relative`}>
                      <Icon size={40} className="text-sand-700/20" />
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
                    <div className="p-3.5" style={{ borderTop: "0.5px solid #e2e8f0" }}>
                      <p className="text-[1.05rem] font-black text-[#071428] leading-none">{fmt(l.price5t)}</p>
                      <p className="text-[10px] text-[#64748b] mb-2.5">/ 5T &nbsp;·&nbsp; {fmt(l.price10t)} / 10T</p>
                      <p className="text-[0.8rem] font-bold text-[#071428] leading-tight truncate">{l.seller}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin size={9} className="text-[#64748b] flex-shrink-0" />
                        <span className="text-[10px] text-[#64748b] truncate">{l.lga}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1.5">
                        <Stars rating={l.rating} />
                        <span className="text-[10px] font-semibold text-[#64748b]">{l.rating}</span>
                        <span className="text-[10px] text-[#94a3b8]">({l.reviews})</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Bottom CTA cards */}
          <div className="mt-10 grid grid-cols-2 gap-3">
            <Link href="/seller/register" className="bg-white rounded-xl border border-[#e2e8f0] p-4 flex flex-col gap-2.5 hover:border-river hover:shadow-sm transition-all duration-200">
              <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center">
                <Package size={16} className="text-river" />
              </div>
              <div>
                <p className="text-[0.88rem] font-bold text-[#071428]">Sell sand</p>
                <p className="text-xs text-[#64748b] mt-0.5 leading-relaxed">Join as a verified seller and reach buyers across Ebonyi.</p>
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-river mt-auto">Register <ArrowRight size={11} /></span>
            </Link>
            <Link href="/driver/register" className="bg-white rounded-xl border border-[#e2e8f0] p-4 flex flex-col gap-2.5 hover:border-river hover:shadow-sm transition-all duration-200">
              <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center">
                <Truck size={16} className="text-river" />
              </div>
              <div>
                <p className="text-[0.88rem] font-bold text-[#071428]">Drive for us</p>
                <p className="text-xs text-[#64748b] mt-0.5 leading-relaxed">Earn delivering sand across Ebonyi State.</p>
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
