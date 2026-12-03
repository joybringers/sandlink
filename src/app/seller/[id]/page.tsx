"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, Star, Shield, MapPin, Package,
  Mountain, Waves, Layers, ArrowRight, CheckCircle2,
  Truck, Clock,
} from "lucide-react";
import BuyerNav from "@/components/BuyerNav";

function fmt(n: number) { return "\u20A6" + n.toLocaleString("en-NG"); }

type SandType = "sharp" | "plaster" | "filling";

const SAND_ICON: Record<SandType, typeof Package> = {
  sharp: Mountain, plaster: Waves, filling: Layers,
};

const SELLERS: {
  id: string; seller: string; type: SandType;
  sand: string; igbo: string; lga: string;
  price5t: number; price10t: number;
  rating: number; reviews: number; verified: boolean;
  since: string; deliveries: number;
}[] = [
  { id: "1",  seller: "Obinna Sand Supplies",      type: "sharp",   sand: "Sharp Sand",   igbo: "Nkume Oji", lga: "Abakaliki",    price5t: 21000, price10t: 36000, rating: 4.8, reviews: 61, verified: true,  since: "Jul 2024", deliveries: 94  },
  { id: "2",  seller: "Mama Chioma Sand",           type: "sharp",   sand: "Sharp Sand",   igbo: "Nkume Oji", lga: "Ebonyi",       price5t: 20000, price10t: 34000, rating: 4.6, reviews: 38, verified: true,  since: "Jan 2025", deliveries: 55  },
  { id: "3",  seller: "Nwosu Building Materials",   type: "plaster", sand: "Plaster Sand", igbo: "Nkume Ede", lga: "Izzi",         price5t: 18000, price10t: 31000, rating: 4.5, reviews: 24, verified: false, since: "Mar 2025", deliveries: 31  },
  { id: "4",  seller: "Grace Obi Sand Enterprises", type: "filling", sand: "Filling Sand", igbo: "Nkume Olu", lga: "Abakaliki",    price5t: 14000, price10t: 24000, rating: 4.3, reviews: 17, verified: true,  since: "Apr 2025", deliveries: 24  },
  { id: "5",  seller: "Eze Sand & Aggregates",      type: "sharp",   sand: "Sharp Sand",   igbo: "Nkume Oji", lga: "Ezza North",   price5t: 22000, price10t: 38000, rating: 4.7, reviews: 44, verified: true,  since: "Oct 2024", deliveries: 68  },
  { id: "6",  seller: "Okonkwo Sand Co.",           type: "plaster", sand: "Plaster Sand", igbo: "Nkume Ede", lga: "Ikwo",         price5t: 17500, price10t: 30000, rating: 4.2, reviews: 12, verified: false, since: "Jun 2025", deliveries: 15  },
  { id: "7",  seller: "Nnanna Sand Supply",         type: "filling", sand: "Filling Sand", igbo: "Nkume Olu", lga: "Ishielu",      price5t: 13500, price10t: 23000, rating: 4.4, reviews: 29, verified: true,  since: "Feb 2025", deliveries: 40  },
  { id: "8",  seller: "Bright Aggregate Ltd",       type: "sharp",   sand: "Sharp Sand",   igbo: "Nkume Oji", lga: "Afikpo North", price5t: 23000, price10t: 40000, rating: 4.9, reviews: 83, verified: true,  since: "May 2024", deliveries: 121 },
  { id: "9",  seller: "Chika Sand Merchants",       type: "plaster", sand: "Plaster Sand", igbo: "Nkume Ede", lga: "Onicha",       price5t: 16000, price10t: 28000, rating: 4.1, reviews: 9,  verified: false, since: "Aug 2025", deliveries: 11  },
  { id: "10", seller: "Ugwu Sand Depot",            type: "filling", sand: "Filling Sand", igbo: "Nkume Olu", lga: "Ebonyi",       price5t: 13000, price10t: 22000, rating: 4.5, reviews: 33, verified: true,  since: "Dec 2024", deliveries: 48  },
  { id: "11", seller: "Ikenna Premium Sand",        type: "sharp",   sand: "Sharp Sand",   igbo: "Nkume Oji", lga: "Afikpo South", price5t: 24000, price10t: 41000, rating: 4.7, reviews: 56, verified: true,  since: "Sep 2024", deliveries: 80  },
  { id: "12", seller: "Amaka Building Supplies",    type: "plaster", sand: "Plaster Sand", igbo: "Nkume Ede", lga: "Ezza South",   price5t: 17000, price10t: 29000, rating: 4.0, reviews: 8,  verified: false, since: "Jul 2025", deliveries: 10  },
];

const SAMPLE_REVIEWS = [
  { name: "Chidi O.",  rating: 5, text: "Delivery was fast and the sand quality was excellent. Will order again.",       time: "2 days ago" },
  { name: "Ngozi A.",  rating: 4, text: "Good experience overall. Driver was polite and delivery was on time.",           time: "1 week ago" },
  { name: "Emeka U.",  rating: 5, text: "Very satisfied. Sand was clean and the quantity was correct. Highly recommend.", time: "2 weeks ago" },
];

function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} className={n <= Math.round(rating) ? "text-ochre fill-ochre" : "text-ink-200"} />
      ))}
    </span>
  );
}

export function generateStaticParams() {
  return SELLERS.map((s) => ({ id: s.id }));
}

export default function SellerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const seller = SELLERS.find((s) => s.id === id);

  if (!seller) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream gap-4 px-4">
        <Package size={40} className="text-ink-200" />
        <h1 className="text-lg font-bold text-ink">Seller not found</h1>
        <Link href="/" className="btn-primary">Back to listings</Link>
      </div>
    );
  }

  const Icon = SAND_ICON[seller.type];

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Listings</span>
          </Link>
          <div className="flex-1 min-w-0">
            <h1 className="text-base font-bold text-ink truncate">{seller.seller}</h1>
          </div>
          {seller.verified && (
            <div className="flex items-center gap-1 text-river text-xs font-semibold flex-shrink-0">
              <Shield size={13} />
              <span className="hidden sm:block">Verified</span>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 pb-40">
        <div className="page-wrapper max-w-2xl mx-auto py-5 space-y-5">

          {/* Profile card */}
          <div className="card overflow-hidden">
            <div className="h-28 bg-gradient-to-br from-river to-river-700 flex items-center justify-center relative">
              <Icon size={56} className="text-white/20" />
              {seller.verified && (
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  <Shield size={11} className="text-river" />
                  <span className="text-[11px] font-bold text-river uppercase tracking-wide">Verified seller</span>
                </div>
              )}
            </div>

            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-river rounded-2xl flex items-center justify-center flex-shrink-0 -mt-9 border-4 border-white">
                  <Package size={22} className="text-white" />
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <h2 className="text-base font-bold text-ink leading-tight">{seller.seller}</h2>
                  <div className="flex items-center gap-1.5 mt-1">
                    <MapPin size={11} className="text-ink-400" />
                    <span className="text-xs text-ink-500">{seller.lga} LGA</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 pt-4 border-t border-ink-100">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-0.5">
                    <Stars rating={seller.rating} size={11} />
                  </div>
                  <p className="text-sm font-bold text-ink mt-0.5">{seller.rating}</p>
                  <p className="text-[10px] text-ink-400">{seller.reviews} reviews</p>
                </div>
                <div className="text-center border-x border-ink-100">
                  <p className="text-sm font-bold text-ink">{seller.deliveries}</p>
                  <p className="text-[10px] text-ink-400">deliveries</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-ink">{seller.since}</p>
                  <p className="text-[10px] text-ink-400">on SandLink</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sand listing */}
          <section>
            <h2 className="text-base font-bold text-ink mb-3">What they sell</h2>
            <div className="card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-river" />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{seller.sand}</p>
                  <p className="text-xs text-ink-400">{seller.igbo}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-cream rounded-xl p-3 text-center">
                  <p className="text-xs text-ink-400 mb-1">5-tonne load</p>
                  <p className="text-xl font-black text-ink">{fmt(seller.price5t)}</p>
                </div>
                <div className="bg-cream rounded-xl p-3 text-center">
                  <p className="text-xs text-ink-400 mb-1">10-tonne load</p>
                  <p className="text-xl font-black text-ink">{fmt(seller.price10t)}</p>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {[
                  { Icon: Truck,        text: "Delivers across " + seller.lga + " LGA" },
                  { Icon: Clock,        text: "Morning & afternoon slots available" },
                  { Icon: CheckCircle2, text: "Escrow payment — pay only when delivered" },
                ].map(({ Icon: I, text }) => (
                  <div key={text} className="flex items-center gap-2 text-xs text-ink-500">
                    <I size={12} className="text-river flex-shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Reviews */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-ink">Reviews</h2>
              <div className="flex items-center gap-1.5">
                <Star size={13} className="text-ochre fill-ochre" />
                <span className="text-sm font-bold text-ink">{seller.rating}</span>
                <span className="text-xs text-ink-400">({seller.reviews})</span>
              </div>
            </div>

            <div className="space-y-3">
              {SAMPLE_REVIEWS.map((r) => (
                <div key={r.name} className="card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-river-50 rounded-full flex items-center justify-center">
                        <span className="text-xs font-black text-river">{r.name[0]}</span>
                      </div>
                      <span className="text-xs font-semibold text-ink">{r.name}</span>
                    </div>
                    <Stars rating={r.rating} size={11} />
                  </div>
                  <p className="text-xs text-ink-600 leading-relaxed">{r.text}</p>
                  <p className="text-[10px] text-ink-300 mt-2">{r.time}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* Sticky order CTA */}
      <div className="fixed bottom-16 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-2xl mx-auto">
          <Link href="/order/checkout" className="btn-primary w-full">
            Order from {seller.seller.split(" ")[0]}
            <ArrowRight size={18} className="ml-auto" />
          </Link>
        </div>
      </div>

      <BuyerNav active="home" />
    </div>
  );
}