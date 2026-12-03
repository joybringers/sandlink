import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Star, MapPin, Package, CheckCircle2,
  Clock, ChevronRight, Shield, Mountain, Building2, Paintbrush2
} from "lucide-react";

export const metadata: Metadata = { title: "Seller profile" };

const SELLER = {
  id: "obinna-sand",
  name: "Obinna Sand Supplies",
  owner: "Obinna Okeke",
  lgas: ["Abakaliki", "Ebonyi", "Izzi"],
  verified: true,
  memberSince: "July 2026",
  rating: 4.8,
  reviewCount: 61,
  ordersCompleted: 94,
  responseTime: "Under 30 minutes",
  deliverySuccess: 97,
  about: "We supply quality sharp sand, plaster sand and filling sand sourced directly from approved quarries. All loads are measured and bagged correctly. We cover most of Abakaliki LGA and can arrange same-day delivery for orders placed before 10 am.",
  listings: [
    { id: "l1", sand: "Sharp Sand",   igbo: "Nkume Oji",    price5t: 21000, price10t: 36000, Icon: Mountain,    minOrder: 1, available: true },
    { id: "l2", sand: "Plaster Sand", igbo: "Nkume Ede",    price5t: 18500, price10t: 32000, Icon: Building2,   minOrder: 1, available: true },
    { id: "l3", sand: "Filling Sand", igbo: "Nkume Olu",    price5t: 16500, price10t: 28000, Icon: Paintbrush2, minOrder: 2, available: false },
  ],
  reviews: [
    { buyer: "Nnamdi E.",   rating: 5, text: "Sharp sand was exactly as described. Driver was on time.",              date: "14 Nov 2026" },
    { buyer: "Ngozi U.",    rating: 5, text: "Very responsive. Accepted order in 10 minutes.",                       date: "10 Nov 2026" },
    { buyer: "Chidi N.",    rating: 4, text: "Good quality but driver arrived 30 minutes after the slot window.",    date: "05 Nov 2026" },
  ],
};

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map((n) => (
        <Star
          key={n}
          size={14}
          className={n <= Math.round(rating) ? "text-ochre fill-ochre" : "text-ink-200"}
        />
      ))}
    </div>
  );
}

export default function SellerProfilePage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/order"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Find sand</span>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-river pt-8 pb-6">
        <div className="page-wrapper max-w-2xl mx-auto">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Package size={24} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-2 flex-wrap">
                <h1 className="text-white text-lg font-bold leading-tight">{SELLER.name}</h1>
                {SELLER.verified && (
                  <div className="flex items-center gap-1 bg-white/20 rounded-full px-2 py-0.5 flex-shrink-0">
                    <Shield size={11} className="text-white" />
                    <span className="text-white text-xs font-semibold">Verified</span>
                  </div>
                )}
              </div>
              <p className="text-river-100 text-xs mt-1">Member since {SELLER.memberSince}</p>
              <div className="flex items-center gap-1.5 mt-2">
                <Stars rating={SELLER.rating} />
                <span className="text-white font-bold text-sm">{SELLER.rating}</span>
                <span className="text-river-200 text-xs">({SELLER.reviewCount})</span>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-5 grid grid-cols-3 gap-2">
            {[
              { label: "Orders done",         value: String(SELLER.ordersCompleted) },
              { label: "On-time rate",         value: `${SELLER.deliverySuccess}%` },
              { label: "Avg response",         value: SELLER.responseTime },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 rounded-xl p-3 text-center">
                <p className="text-white font-bold text-base">{s.value}</p>
                <p className="text-river-200 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="flex-1 py-6 pb-24">
        <div className="page-wrapper max-w-2xl mx-auto space-y-6">

          {/* Coverage */}
          <div className="card p-5">
            <div className="flex items-start gap-3 mb-3">
              <MapPin size={16} className="text-river mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-ink">Delivers to</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {SELLER.lgas.map((l) => (
                    <span key={l} className="badge-blue">{l}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={16} className="text-river mt-0.5 flex-shrink-0" />
              <p className="text-sm text-ink-600">Accepts orders 08:00 – 15:00 · Deliveries 08:00 – 17:00</p>
            </div>
          </div>

          {/* About */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-3">About this seller</h2>
            <p className="text-sm text-ink-700 leading-relaxed">{SELLER.about}</p>
          </div>

          {/* Listings */}
          <section>
            <h2 className="text-base font-bold text-ink mb-3">Available sand</h2>
            <div className="space-y-3">
              {SELLER.listings.map((l) => (
                <Link
                  key={l.id}
                  href={`/order/listing/${l.id}`}
                  className={`card-hover block p-5 ${!l.available ? "opacity-50 pointer-events-none" : ""}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <l.Icon size={20} className="text-river" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-base font-bold text-ink">{l.sand}</p>
                        {l.available ? (
                          <span className="badge-green">Available</span>
                        ) : (
                          <span className="badge-gray">Unavailable</span>
                        )}
                      </div>
                      <p className="text-sm text-ink-400 mt-0.5">{l.igbo}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm">
                        <div>
                          <p className="text-xs text-ink-400">5T load</p>
                          <p className="font-bold text-ink">{fmt(l.price5t)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-ink-400">10T load</p>
                          <p className="font-bold text-ink">{fmt(l.price10t)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-ink-400">Min order</p>
                          <p className="font-bold text-ink">{l.minOrder} load</p>
                        </div>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-ink-300 flex-shrink-0 mt-1" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Reviews */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-ink">Reviews</h2>
              <div className="flex items-center gap-1.5">
                <Stars rating={SELLER.rating} />
                <span className="text-sm font-bold text-ink">{SELLER.rating}</span>
                <span className="text-sm text-ink-400">({SELLER.reviewCount})</span>
              </div>
            </div>
            <div className="space-y-3">
              {SELLER.reviews.map((r, i) => (
                <div key={i} className="card p-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <Stars rating={r.rating} />
                      <span className="text-sm font-bold text-ink">{r.buyer}</span>
                    </div>
                    <span className="text-xs text-ink-400">{r.date}</span>
                  </div>
                  <p className="text-sm text-ink-700 leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Trust badges */}
          <div className="card p-5">
            <h2 className="text-sm font-bold text-ink mb-4">Why buy from this seller</h2>
            <div className="space-y-3">
              {[
                { Icon: Shield,       text: "Identity and business documents verified by ELMORIL LTD" },
                { Icon: CheckCircle2, text: "Payment held in escrow until you confirm delivery" },
                { Icon: Clock,        text: "24-hour dispute resolution if something goes wrong" },
              ].map((b) => (
                <div key={b.text} className="flex items-start gap-3">
                  <b.Icon size={15} className="text-river flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-ink-600">{b.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 py-4">
        <div className="page-wrapper max-w-2xl mx-auto">
          <Link href="/order/checkout" className="btn-primary w-full">
            Order from this seller
            <ChevronRight size={18} />
          </Link>
        </div>
      </div>

    </div>
  );
}
