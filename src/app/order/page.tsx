import type { Metadata } from "next";
import Link from "next/link";
import {
  Search, SlidersHorizontal, ChevronRight, Star,
  MapPin, Truck, CheckCircle2, Building2, Paintbrush2, Mountain, Package
} from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "Find sand" };

const LISTINGS = [
  {
    id: "1",
    seller: "Obinna Sand Supplies",
    area: "Abakaliki - Izzi",
    sandType: "Sharp Sand",
    minOrder: "1 load",
    pricePerLoad: 18500,
    rating: 4.9,
    reviews: 47,
    verified: true,
    ordersComplete: 142,
    availableDays: "Mon to Sat",
    badge: "Popular",
    SandIcon: Building2,
  },
  {
    id: "2",
    seller: "Eze Quarry & Haulage",
    area: "Ikwo",
    sandType: "Sharp Sand",
    minOrder: "2 loads",
    pricePerLoad: 16000,
    rating: 4.7,
    reviews: 29,
    verified: true,
    ordersComplete: 89,
    availableDays: "Mon to Fri",
    badge: null,
    SandIcon: Building2,
  },
  {
    id: "3",
    seller: "Chukwuemeka Sand",
    area: "Afikpo North",
    sandType: "Plaster Sand",
    minOrder: "1 load",
    pricePerLoad: 14000,
    rating: 4.6,
    reviews: 18,
    verified: true,
    ordersComplete: 54,
    availableDays: "Mon to Sat",
    badge: "New",
    SandIcon: Paintbrush2,
  },
  {
    id: "4",
    seller: "Nwosu Building Materials",
    area: "Ebonyi",
    sandType: "Filling Sand",
    minOrder: "1 load",
    pricePerLoad: null,
    rating: 4.5,
    reviews: 11,
    verified: true,
    ordersComplete: 33,
    availableDays: "Tue to Sun",
    badge: null,
    SandIcon: Mountain,
  },
];

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

export default function FindSandPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar title="Find sand" back={{ href: "/", label: "Home" }} />

      {/* Search bar */}
      <div className="bg-white border-b border-ink-200/40 px-4 py-4 sticky top-16 z-30">
        <div className="page-wrapper flex gap-3">
          <div className="relative flex-1">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              placeholder="Search by sand type or area..."
              className="w-full h-12 pl-10 pr-4 text-base bg-ink-100 border-0 rounded-xl text-ink placeholder-ink-400
                         focus:bg-white focus:ring-2 focus:ring-river/30 transition-all"
            />
          </div>
          <button
            className="h-12 w-12 flex items-center justify-center bg-ink-100 rounded-xl hover:bg-ink-200 transition-fast flex-shrink-0"
            aria-label="Filters"
          >
            <SlidersHorizontal size={20} className="text-ink-600" />
          </button>
        </div>
      </div>

      {/* Filter chips */}
      <div className="bg-white border-b border-ink-200/20 px-4 py-3 overflow-x-auto">
        <div className="page-wrapper flex gap-2 w-max sm:w-auto">
          {["All types", "Sharp Sand", "Plaster Sand", "Filling Sand"].map((f, i) => (
            <button
              key={f}
              className={`h-9 px-4 rounded-full text-sm font-medium whitespace-nowrap transition-fast border ${
                i === 0
                  ? "bg-river text-white border-river"
                  : "bg-white text-ink-600 border-ink-200 hover:border-river-300"
              }`}
            >
              {f}
            </button>
          ))}
          <div className="w-px bg-ink-200 self-stretch mx-1" />
          {["Abakaliki", "Ikwo", "Afikpo"].map((lga) => (
            <button
              key={lga}
              className="h-9 px-4 rounded-full text-sm font-medium whitespace-nowrap border border-ink-200 bg-white text-ink-600 hover:border-river-300 transition-fast"
            >
              {lga}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <main className="flex-1 px-4 py-5">
        <div className="page-wrapper">
          <p className="text-sm text-ink-400 mb-4 font-medium">
            {LISTINGS.length} sellers found &middot; sorted by price
          </p>
          <div className="space-y-4">
            {LISTINGS.map((l) => (
              <Link
                key={l.id}
                href={`/order/listing/${l.id}`}
                className="card-hover block"
                aria-label={`${l.seller} - ${l.sandType}`}
              >
                <div className="flex">
                  {/* Sand icon placeholder */}
                  <div
                    className="w-32 sm:w-40 flex-shrink-0 sand-placeholder flex items-center justify-center"
                    style={{ minHeight: 130 }}
                    aria-hidden
                  >
                    <l.SandIcon size={40} className="text-sand-600 opacity-60" />
                  </div>

                  <div className="flex-1 p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h2 className="text-lg font-bold text-ink leading-tight">{l.seller}</h2>
                            {l.badge && (
                              <span className={l.badge === "Popular" ? "badge-blue" : "badge-orange"}>
                                {l.badge}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 mt-1 text-sm text-ink-500">
                            <MapPin size={13} />
                            <span>{l.area}</span>
                          </div>
                        </div>
                        <ChevronRight size={20} className="text-ink-300 flex-shrink-0 mt-1" />
                      </div>

                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="badge-gray">{l.sandType}</span>
                        <span className="badge-gray">
                          <Truck size={12} />
                          {l.availableDays}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-end justify-between mt-3 pt-3 border-t border-ink-100">
                      <div>
                        {l.pricePerLoad ? (
                          <p className="text-xl font-bold text-ink">
                            {fmt(l.pricePerLoad)}
                            <span className="text-sm font-normal text-ink-400 ml-1">/ load</span>
                          </p>
                        ) : (
                          <p className="text-base font-semibold text-river">Ask for a quote</p>
                        )}
                        <p className="text-xs text-ink-400 mt-0.5">Min {l.minOrder}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-1 text-sm font-medium">
                          <Star size={13} className="text-ochre fill-ochre" />
                          <span className="text-ink font-bold">{l.rating}</span>
                          <span className="text-ink-400">({l.reviews})</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-ink-500">
                          <CheckCircle2 size={12} className="text-success" />
                          {l.verified && <span className="text-river-700 font-medium">Verified</span>}
                          <span className="text-ink-300">&middot;</span>
                          <span>{l.ordersComplete} orders</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
