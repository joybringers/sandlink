import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, CheckCircle2, Package, Truck,
  Phone, MapPin, Star, ChevronRight, Shield
} from "lucide-react";

export const metadata: Metadata = { title: "Order receipt" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const ORDER = {
  id: "SL-2026-00831",
  status: "done" as const,
  sand: "Plaster Sand",
  igbo: "Nkume Ede",
  loads: 2,
  truckSize: "5T",
  pricePerLoad: 21000,
  total: 42000,
  placed: "16 Nov 2026, 7:42 am",
  delivered: "16 Nov 2026, 11:08 am",
  deliverySlot: "16 Nov · AM",
  seller: {
    name: "Obinna Sand Supplies",
    id: "obinna-sand",
    phone: "+234 801 XXX XXXX",
    rating: 4.8,
  },
  driver: {
    name: "Chukwuemeka Eze",
    phone: "+234 803 XXX XXXX",
    plate: "KLA 234 EBY",
  },
  address: {
    lga: "Ebonyi",
    street: "14 Station Rd, GRA",
    landmark: "Opposite First Bank",
  },
  events: [
    { label: "Order placed",          time: "7:42 am" },
    { label: "Seller accepted",       time: "8:05 am" },
    { label: "Driver picked up load", time: "9:30 am" },
    { label: "Delivery confirmed",    time: "11:08 am" },
  ],
};

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={12} className={n <= Math.round(rating) ? "text-ochre fill-ochre" : "text-ink-200"} />
      ))}
    </span>
  );
}

export default function OrderReceiptPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/orders"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">My orders</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink truncate">{ORDER.id}</h1>
          </div>
          <span className="badge-green">Completed</span>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {/* Completion banner */}
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-50 border border-green-200">
            <CheckCircle2 size={20} className="text-success flex-shrink-0" />
            <div>
              <p className="text-sm font-bold text-ink">Delivery completed</p>
              <p className="text-xs text-ink-500 mt-0.5">Your sand was delivered and payment released on {ORDER.delivered}.</p>
            </div>
          </div>

          {/* Order summary */}
          <div className="card p-5">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-4">Order summary</p>
            <div className="space-y-2.5">
              <div className="flex justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Package size={15} className="text-ink-400" />
                  <span className="text-sm text-ink">{ORDER.sand} ({ORDER.igbo})</span>
                </div>
                <span className="text-sm font-semibold text-ink">{ORDER.loads} × {ORDER.truckSize}</span>
              </div>
              <div className="flex justify-between gap-2 text-sm">
                <span className="text-ink-400">Price per load</span>
                <span className="font-semibold text-ink">{fmt(ORDER.pricePerLoad)}</span>
              </div>
              <div className="flex justify-between gap-2 text-sm">
                <span className="text-ink-400">Delivery slot</span>
                <span className="font-semibold text-ink">{ORDER.deliverySlot}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-ink-100 flex justify-between items-center gap-2">
              <div className="flex items-center gap-1.5">
                <Shield size={14} className="text-river" />
                <span className="text-sm font-semibold text-ink">Total paid</span>
              </div>
              <span className="text-lg font-black text-river">{fmt(ORDER.total)}</span>
            </div>
          </div>

          {/* Delivery address */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Delivery address</h2>
            </div>
            <div className="px-5 py-4 flex items-start gap-3">
              <MapPin size={15} className="text-ink-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-ink">{ORDER.address.street}</p>
                <p className="text-sm text-ink-500 mt-0.5">{ORDER.address.landmark}</p>
                <p className="text-sm text-ink-400 mt-0.5">{ORDER.address.lga}</p>
              </div>
            </div>
          </div>

          {/* Seller & driver */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Seller &amp; driver</h2>
            </div>
            <div className="divide-y divide-ink-100">
              <Link href={`/seller/${ORDER.seller.id}`} className="px-5 py-4 flex items-center gap-4 hover:bg-ink-50 transition-fast">
                <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Package size={16} className="text-river" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink">{ORDER.seller.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Stars rating={ORDER.seller.rating} />
                    <span className="text-xs font-bold text-ink">{ORDER.seller.rating}</span>
                  </div>
                </div>
                <ChevronRight size={14} className="text-ink-300" />
              </Link>
              <div className="px-5 py-4 flex items-center gap-4">
                <div className="w-9 h-9 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Truck size={16} className="text-ink-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink">{ORDER.driver.name}</p>
                  <p className="text-xs text-ink-400 mt-0.5">{ORDER.driver.plate}</p>
                </div>
                <a href={`tel:${ORDER.driver.phone}`} className="flex items-center gap-1 text-sm font-semibold text-river hover:underline">
                  <Phone size={13} />
                  Call
                </a>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-4">Order timeline</h2>
            <div className="space-y-3">
              {ORDER.events.map((e, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-river flex-shrink-0 mt-0.5" />
                    {i < ORDER.events.length - 1 && <div className="w-px flex-1 bg-ink-100 my-1 min-h-[16px]" />}
                  </div>
                  <div className="flex-1 pb-1">
                    <p className="text-sm font-semibold text-ink">{e.label}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{e.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leave a review CTA */}
          <Link
            href={`/review/${ORDER.id}`}
            className="card-hover flex items-center justify-between gap-3 p-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Star size={18} className="text-ochre" />
              </div>
              <div>
                <p className="text-sm font-bold text-ink">Leave a review</p>
                <p className="text-xs text-ink-400 mt-0.5">Rate your experience with {ORDER.seller.name}</p>
              </div>
            </div>
            <ChevronRight size={15} className="text-ink-300 flex-shrink-0" />
          </Link>

        </div>
      </main>

    </div>
  );
}
