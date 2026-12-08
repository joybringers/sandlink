"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Mountain, Building2, Paintbrush2,
  Calendar, Shield, ArrowRight
} from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const SELLER = { id: "1", name: "Obinna Sand Supplies" };

const SAND_TYPES = [
  { id: "sharp",   label: "Sharp Sand",   igbo: "Nkume Oji",  Icon: Mountain,    price5t: 21000, price10t: 36000 },
  { id: "plaster", label: "Plaster Sand", igbo: "Nkume Ede",  Icon: Building2,   price5t: 18500, price10t: 32000 },
  { id: "filling", label: "Filling Sand", igbo: "Nkume Olu",  Icon: Paintbrush2, price5t: 16500, price10t: 28000 },
];

const SLOTS = [
  { id: "s1", label: "Wed 19 Nov – Morning",   sub: "08:00 – 12:00" },
  { id: "s2", label: "Wed 19 Nov – Afternoon", sub: "12:00 – 17:00" },
  { id: "s3", label: "Thu 20 Nov – Morning",   sub: "08:00 – 12:00" },
  { id: "s4", label: "Thu 20 Nov – Afternoon", sub: "12:00 – 17:00" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const [selectedSandId, setSelectedSandId] = useState("sharp");
  const [truckSize, setTruckSize] = useState<"5T" | "10T">("5T");
  const [loads, setLoads] = useState(1);
  const [slotId, setSlotId] = useState("s1");

  const selectedSand = SAND_TYPES.find((s) => s.id === selectedSandId) ?? SAND_TYPES[0];
  const unitPrice = truckSize === "5T" ? selectedSand.price5t : selectedSand.price10t;
  const total = unitPrice * loads;

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      <TopBar
        back={{ href: `/seller/${SELLER.id}`, label: SELLER.name }}
        step={{ current: 1, total: 3 }}
      />

      {/* Two-column layout on desktop */}
      <div className="flex-1 page-wrapper py-6 pb-36 md:pb-10">
        <div className="md:flex md:gap-8 md:items-start">

          {/* Left: form sections */}
          <div className="flex-1 min-w-0 space-y-6">

            <div>
              <h1 className="text-2xl font-bold text-ink">Choose your sand</h1>
              <p className="text-ink-600 mt-1">Select type, truck size and when to deliver.</p>
            </div>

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
                    className={`flex items-center gap-3 px-3 py-2.5 bg-white rounded-xl border-2 cursor-pointer transition-fast ${
                      s.id === selectedSandId
                        ? "border-river bg-river-50/50"
                        : "border-ink-100 hover:border-river"
                    }`}
                  >
                    <input
                      type="radio"
                      name="sand"
                      value={s.id}
                      checked={s.id === selectedSandId}
                      onChange={() => setSelectedSandId(s.id)}
                      className="sr-only"
                    />
                    <div className="w-8 h-8 bg-river-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <s.Icon size={15} className="text-river" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-ink">{s.label}</p>
                      <p className="text-xs text-ink-400">{s.igbo}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-ink-400">5T / load</p>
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
                {(["5T", "10T"] as const).map((size) => (
                  <label
                    key={size}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 cursor-pointer transition-fast ${
                      size === truckSize
                        ? "border-river bg-river-50/50"
                        : "border-ink-100 bg-white hover:border-river"
                    }`}
                  >
                    <input
                      type="radio"
                      name="truck"
                      value={size}
                      checked={size === truckSize}
                      onChange={() => setTruckSize(size)}
                      className="sr-only"
                    />
                    <p className="text-lg font-black text-ink">{size}</p>
                    <p className="text-xs text-ink-400">per load</p>
                    <p className="text-sm font-bold text-river">
                      {fmt(size === "5T" ? selectedSand.price5t : selectedSand.price10t)}
                    </p>
                  </label>
                ))}
              </div>
              <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-ink-100">
                <p className="text-sm font-semibold text-ink">Number of loads</p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setLoads(Math.max(1, loads - 1))}
                    className="w-8 h-8 rounded-lg bg-ink-100 flex items-center justify-center text-ink font-bold text-lg hover:bg-ink-200 transition-fast"
                  >
                    -
                  </button>
                  <span className="text-xl font-black text-ink w-6 text-center">{loads}</span>
                  <button
                    onClick={() => setLoads(Math.min(10, loads + 1))}
                    className="w-8 h-8 rounded-lg bg-river-50 flex items-center justify-center text-river font-bold text-lg hover:bg-river-100 transition-fast"
                  >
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
                    className={`flex items-center gap-3 px-3 py-2.5 bg-white rounded-xl border-2 cursor-pointer transition-fast ${
                      slot.id === slotId
                        ? "border-river bg-river-50/50"
                        : "border-ink-100 hover:border-river"
                    }`}
                  >
                    <input
                      type="radio"
                      name="slot"
                      value={slot.id}
                      checked={slot.id === slotId}
                      onChange={() => setSlotId(slot.id)}
                      className="sr-only"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-ink">{slot.label}</p>
                      <p className="text-xs text-ink-400 mt-0.5">{slot.sub}</p>
                    </div>
                    {slot.id === slotId && (
                      <div className="w-4 h-4 rounded-full bg-river flex-shrink-0" />
                    )}
                  </label>
                ))}
              </div>
            </section>

          </div>

          {/* Right: summary sidebar (desktop only) */}
          <aside className="hidden md:block w-80 flex-shrink-0 sticky top-20">
            <div className="bg-white rounded-2xl border border-ink-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-ink-100">
                <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider">Order summary</p>
              </div>
              <div className="px-5 py-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-ink-400">Sand type</span>
                  <span className="font-semibold text-ink">{selectedSand.label}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-400">Truck size</span>
                  <span className="font-semibold text-ink">{truckSize}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-400">Loads</span>
                  <span className="font-semibold text-ink">{loads}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-400">Unit price</span>
                  <span className="font-semibold text-ink">{fmt(unitPrice)}</span>
                </div>
                <div className="pt-3 border-t border-ink-100 flex justify-between items-center">
                  <span className="text-sm font-semibold text-ink">Subtotal</span>
                  <span className="text-xl font-black text-river">{fmt(total)}</span>
                </div>
                <p className="text-xs text-ink-400">Delivery fee added at checkout</p>
              </div>
              <div className="px-5 pb-5 space-y-3">
                <div className="flex items-start gap-2.5 px-3 py-2.5 rounded-xl bg-river-50 border border-river-100">
                  <Shield size={13} className="text-river flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-ink-600 leading-relaxed">
                    Money held safely in escrow. Released only after you confirm delivery with your 4-digit SMS code.
                  </p>
                </div>
                <button
                  onClick={() => router.push("/order/address")}
                  className="btn-primary w-full"
                >
                  Next: Delivery address
                  <ArrowRight size={18} className="ml-auto" />
                </button>
              </div>
            </div>
          </aside>

        </div>
      </div>

      {/* Mobile sticky footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 pt-4 pb-6">
        <div className="page-wrapper mx-auto space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-ink-400">
                {selectedSand.label} &middot; {loads} &times; {truckSize}
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-xl font-black text-ink">{fmt(total)}</span>
                <span className="text-xs text-ink-400">est. subtotal</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => router.push("/order/address")}
            className="btn-primary w-full"
          >
            Next: Delivery address
            <ArrowRight size={18} className="ml-auto" />
          </button>
        </div>
      </div>

    </div>
  );
}
