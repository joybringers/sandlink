import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Mountain, Building2, Paintbrush2,
  Calendar, MapPin, Shield, Info, ChevronRight, ArrowRight
} from "lucide-react";

export const metadata: Metadata = { title: "Checkout" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const SELLER = { id: "obinna-sand", name: "Obinna Sand Supplies" };

const SAND_TYPES = [
  { id: "sharp",   label: "Sharp Sand",   igbo: "Nkume Oji",  Icon: Mountain,    price5t: 21000, price10t: 36000 },
  { id: "plaster", label: "Plaster Sand", igbo: "Nkume Ede",  Icon: Building2,   price5t: 18500, price10t: 32000 },
  { id: "filling", label: "Filling Sand", igbo: "Nkume Olu",  Icon: Paintbrush2, price5t: 16500, price10t: 28000 },
];

const SLOTS = [
  { id: "s1", label: "Wed 19 Nov · Morning",   sub: "08:00 – 12:00" },
  { id: "s2", label: "Wed 19 Nov · Afternoon", sub: "12:00 – 17:00" },
  { id: "s3", label: "Thu 20 Nov · Morning",   sub: "08:00 – 12:00" },
  { id: "s4", label: "Thu 20 Nov · Afternoon", sub: "12:00 – 17:00" },
];

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

export default function CheckoutPage() {
  const selectedSand   = SAND_TYPES[0];
  const truckSize      = "5T";
  const loads          = 1;
  const unitPrice      = truckSize === "5T" ? selectedSand.price5t : selectedSand.price10t;
  const total          = unitPrice * loads;

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href={`/seller/${SELLER.id}`}
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">{SELLER.name}</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Order summary</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-36">
        <div className="page-wrapper max-w-sm mx-auto space-y-7">

          {/* Sand type */}
          <section>
            <p className="input-label mb-3">
              Sand type
              <span className="text-danger ml-1" aria-hidden>*</span>
            </p>
            <div className="space-y-2">
              {SAND_TYPES.map((s) => (
                <label
                  key={s.id}
                  className={`flex items-center gap-3 p-4 bg-white rounded-2xl border-2 cursor-pointer transition-fast ${
                    s.id === selectedSand.id
                      ? "border-river bg-river-50/50"
                      : "border-ink-100 hover:border-river"
                  }`}
                >
                  <input type="radio" name="sand" value={s.id} defaultChecked={s.id === selectedSand.id} className="sr-only" />
                  <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <s.Icon size={18} className="text-river" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-ink">{s.label}</p>
                    <p className="text-xs text-ink-400">{s.igbo}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-ink-400">5T</p>
                    <p className="text-sm font-bold text-ink">{fmt(s.price5t)}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* Truck size & loads */}
          <section>
            <p className="input-label mb-3">Truck size &amp; loads</p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {["5T", "10T"].map((size) => (
                <label
                  key={size}
                  className={`flex flex-col items-center gap-1 p-4 rounded-2xl border-2 cursor-pointer transition-fast ${
                    size === truckSize
                      ? "border-river bg-river-50/50"
                      : "border-ink-100 bg-white hover:border-river"
                  }`}
                >
                  <input type="radio" name="truck" value={size} defaultChecked={size === truckSize} className="sr-only" />
                  <p className="text-lg font-black text-ink">{size}</p>
                  <p className="text-xs text-ink-400">per load</p>
                  <p className="text-sm font-bold text-river">
                    {fmt(size === "5T" ? selectedSand.price5t : selectedSand.price10t)}
                  </p>
                </label>
              ))}
            </div>

            {/* Load counter */}
            <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-ink-100">
              <p className="text-sm font-semibold text-ink">Number of loads</p>
              <div className="flex items-center gap-4">
                <button className="w-8 h-8 rounded-xl bg-ink-100 flex items-center justify-center text-ink font-bold text-lg hover:bg-ink-200 transition-fast">
                  −
                </button>
                <span className="text-xl font-black text-ink w-6 text-center">{loads}</span>
                <button className="w-8 h-8 rounded-xl bg-river-50 flex items-center justify-center text-river font-bold text-lg hover:bg-river-100 transition-fast">
                  +
                </button>
              </div>
            </div>
          </section>

          {/* Delivery slot */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Calendar size={15} className="text-ink-400" />
              <p className="input-label">Delivery slot</p>
            </div>
            <div className="space-y-2">
              {SLOTS.map((slot) => (
                <label
                  key={slot.id}
                  className={`flex items-center gap-3 p-4 bg-white rounded-2xl border-2 cursor-pointer transition-fast ${
                    slot.id === "s1"
                      ? "border-river bg-river-50/50"
                      : "border-ink-100 hover:border-river"
                  }`}
                >
                  <input type="radio" name="slot" value={slot.id} defaultChecked={slot.id === "s1"} className="sr-only" />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-ink">{slot.label}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{slot.sub}</p>
                  </div>
                  {slot.id === "s1" && (
                    <div className="w-4 h-4 rounded-full bg-river flex-shrink-0" />
                  )}
                </label>
              ))}
            </div>
          </section>

          {/* Delivery address */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={15} className="text-ink-400" />
              <p className="input-label">Delivery address</p>
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="lga" className="text-sm text-ink-500 mb-1 block">LGA</label>
                <select id="lga" className="input text-ink bg-white" defaultValue="">
                  <option value="" disabled>Choose your LGA&hellip;</option>
                  {LGAS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="address" className="text-sm text-ink-500 mb-1 block">Street address</label>
                <input id="address" type="text" placeholder="e.g. 12 Ogoja Road, Abakaliki" className="input" />
              </div>
              <div>
                <label htmlFor="landmark" className="text-sm text-ink-500 mb-1 block">
                  Landmark
                  <span className="text-ink-400 font-normal ml-1">(optional)</span>
                </label>
                <input id="landmark" type="text" placeholder="e.g. opposite the market" className="input" />
              </div>
            </div>
          </section>

          {/* Escrow notice */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
            <Shield size={15} className="text-river flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-ink">Your payment is protected</p>
              <p className="text-xs text-ink-600 mt-0.5 leading-relaxed">
                Your money is held safely in escrow and only released to the seller after you confirm delivery with your 4-digit SMS code.
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* Sticky order summary + CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 pt-4 pb-6">
        <div className="page-wrapper max-w-sm mx-auto space-y-3">

          {/* Price breakdown */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-ink-400">
                {selectedSand.label} · {loads} × {truckSize} load
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-xl font-black text-ink">{fmt(total)}</span>
                <span className="text-xs text-ink-400">held in escrow</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-ink-400">
              <Info size={12} />
              <span>Seller payout after 6% fee</span>
            </div>
          </div>

          <button className="btn-primary w-full">
            Place order and pay
            <ArrowRight size={18} className="ml-auto" />
          </button>

          <p className="text-xs text-center text-ink-400">
            By placing this order you agree to the{" "}
            <Link href="/terms" className="text-river hover:underline">Terms of service</Link>
          </p>
        </div>
      </div>

    </div>
  );
}
