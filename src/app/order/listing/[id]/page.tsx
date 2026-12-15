import type { Metadata } from "next";
import Link from "next/link";
import { Star, CheckCircle2, MapPin, Truck, Clock, Shield, ChevronRight, Mountain, Building2, Paintbrush2 } from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "Sand listing" };

const LISTING = {
  id: "1",
  seller: "Obinna Sand Supplies",
  area: "Abakaliki · Izzi",
  verified: true,
  verifiedDate: "12 Aug 2026",
  ordersComplete: 142,
  rating: 4.9,
  reviews: 47,
  bio: "Family business since 2018. We dig from the Cross River area in Izzi LGA and deliver to Abakaliki same day.",
  sandTypes: [
    {
      name: "Sharp Sand",
      goodFor: "Concrete and blocks",
      pricePerLoad: { "5 tonnes": 18500, "10 tonnes": 32000 },
    },
  ],
  deliveryLGAs: [
    { name: "Abakaliki", fee: 2500 },
    { name: "Izzi",      fee: 1000 },
    { name: "Ishielu",   fee: 3500 },
  ],
  availableDays: "Monday to Saturday",
  deliveryHours: "8:00 am – 5:00 pm",
  minOrder: 1,
  photoIcons: [Mountain, Building2, Paintbrush2],
};

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

export default function ListingPage({ params }: { params: { id: string } }) {
  void params;
  const l = LISTING;

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar back={{ href: "/order", label: "Find sand" }} />

      {/* Photo strip */}
      <div className="flex gap-2 px-4 pb-4 overflow-x-auto bg-white">
        {l.photoIcons.map((Icon, i) => (
          <div
            key={i}
            className={`flex-shrink-0 rounded-2xl overflow-hidden flex items-center justify-center sand-placeholder ${
              i === 0 ? "w-64 h-52" : "w-32 h-52"
            }`}
            aria-label={`Sand photo ${i + 1}`}
          >
            <Icon size={i === 0 ? 64 : 40} className="text-sand-600 opacity-50" />
          </div>
        ))}
      </div>

      <main className="flex-1 px-4 py-5 pb-32">
        <div className="page-wrapper space-y-5">

          {/* Header card */}
          <div className="card p-5">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold text-ink">{l.seller}</h1>
                <div className="flex items-center gap-1.5 text-sm text-ink-500 mt-1">
                  <MapPin size={14} />
                  {l.area}
                </div>
              </div>
            </div>

            {/* Verified badge */}
            <div className="mt-4 flex items-start gap-2 bg-river-50 rounded-xl p-3">
              <CheckCircle2 size={18} className="text-river flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-river-800">Verified seller</p>
                <p className="text-xs text-river-600">
                  We checked this seller&apos;s ID and the documents shown, on {l.verifiedDate}.
                  This is not a government licence.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="text-center bg-ink-50 rounded-xl py-3">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star size={14} className="text-ochre fill-ochre" />
                  <span className="text-lg font-bold text-ink">{l.rating}</span>
                </div>
                <p className="text-2xs text-ink-400">{l.reviews} reviews</p>
              </div>
              <div className="text-center bg-ink-50 rounded-xl py-3">
                <p className="text-lg font-bold text-ink mb-1">{l.ordersComplete}</p>
                <p className="text-2xs text-ink-400">orders done</p>
              </div>
              <div className="text-center bg-ink-50 rounded-xl py-3">
                <p className="text-lg font-bold text-success mb-1">Active</p>
                <p className="text-2xs text-ink-400">takes orders</p>
              </div>
            </div>

            <p className="text-base text-ink-600 mt-4 leading-relaxed">{l.bio}</p>
          </div>

          {/* Prices */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-xl font-bold text-ink">Prices</h2>
              <p className="text-sm text-ink-500 mt-0.5">
                Choose your truck size to see the price per load.
              </p>
            </div>
            {l.sandTypes.map((s) => (
              <div key={s.name} className="px-5 py-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge-green">{s.name}</span>
                  <span className="text-sm text-ink-500">&middot; Good for: {s.goodFor}</span>
                </div>
                {Object.entries(s.pricePerLoad).map(([size, price]) => (
                  <div
                    key={size}
                    className="flex items-center justify-between py-3 border-b border-ink-100 last:border-0"
                  >
                    <div className="flex items-center gap-2">
                      <Truck size={16} className="text-ink-400" />
                      <span className="text-base font-medium text-ink">{size} truck</span>
                    </div>
                    <span className="text-xl font-bold text-ink">
                      {fmt(price)}
                      <span className="text-sm font-normal text-ink-400 ml-1">/ load</span>
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Delivery areas */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-xl font-bold text-ink">Delivery areas</h2>
            </div>
            {l.deliveryLGAs.map((d) => (
              <div
                key={d.name}
                className="px-5 py-3.5 flex items-center justify-between border-b border-ink-100 last:border-0"
              >
                <div className="flex items-center gap-2 text-base font-medium text-ink">
                  <MapPin size={15} className="text-ink-400" />
                  {d.name} LGA
                </div>
                <span className="text-base text-ink-600">
                  + {fmt(d.fee)} delivery
                </span>
              </div>
            ))}
          </div>

          {/* Schedule */}
          <div className="card p-5">
            <h2 className="text-xl font-bold text-ink mb-4">Schedule</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center">
                  <Clock size={18} className="text-river" />
                </div>
                <div>
                  <p className="text-sm text-ink-500">Delivery hours</p>
                  <p className="text-base font-semibold text-ink">{l.deliveryHours}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center">
                  <Truck size={18} className="text-river" />
                </div>
                <div>
                  <p className="text-sm text-ink-500">Available days</p>
                  <p className="text-base font-semibold text-ink">{l.availableDays}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center">
                  <Shield size={18} className="text-river" />
                </div>
                <div>
                  <p className="text-sm text-ink-500">Minimum order</p>
                  <p className="text-base font-semibold text-ink">{l.minOrder} load</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Sticky CTA */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-6 pt-4"
        style={{ background: "linear-gradient(to top, rgba(251,246,236,1) 0%, rgba(251,246,236,0) 100%)" }}
      >
        <div className="page-wrapper">
          <Link
            href={`/order/place?listingId=${params.id}`}
            className="btn-primary"
          >
            Order from {l.seller}
            <ChevronRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
