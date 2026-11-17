import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ArrowRight, Info, Calendar } from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "Place order for caller" };

const SELLERS = [
  { id: "1", name: "Obinna Sand Supplies", lga: "Abakaliki", sandTypes: ["Sharp Sand", "Plaster Sand"] },
  { id: "2", name: "Eze Quarry & Haulage", lga: "Ikwo",     sandTypes: ["Sharp Sand"] },
  { id: "3", name: "Chukwuemeka Sand",     lga: "Afikpo N", sandTypes: ["Plaster Sand"] },
];

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

export default function PlaceOrderPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar back={{ href: "/admin", label: "Admin" }} title="Place order for caller" />

      <main className="flex-1 px-4 py-6 pb-32">
        <div className="page-wrapper max-w-sm mx-auto space-y-7">

          <div>
            <h1 className="text-2xl font-bold text-ink">Place order for caller</h1>
            <p className="text-ink-600 mt-1">
              Caller does not have a smartphone. Place this order on their behalf.
            </p>
          </div>

          {/* Caller info */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-4">Caller details</h2>
            <div className="space-y-5">
              <div>
                <label htmlFor="caller-name" className="input-label">Caller name</label>
                <input id="caller-name" type="text" placeholder="e.g. Nnamdi Eze" className="input" />
              </div>
              <div>
                <label htmlFor="caller-phone" className="input-label">
                  <span className="flex items-center gap-1.5">
                    <Phone size={14} className="text-ink-400" />
                    Caller phone number
                  </span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-600 font-semibold text-lg select-none">
                    +234
                  </span>
                  <input
                    id="caller-phone"
                    type="tel"
                    inputMode="tel"
                    placeholder="80X XXX XXXX"
                    className="input pl-16"
                  />
                </div>
                <p className="text-sm text-ink-400 mt-2">
                  We will send the order confirmation and delivery code to this number.
                </p>
              </div>
            </div>
          </section>

          {/* Order details */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-4">Order details</h2>
            <div className="space-y-5">
              <div>
                <label htmlFor="seller" className="input-label">Seller</label>
                <select id="seller" className="input text-ink bg-white" defaultValue="">
                  <option value="" disabled>Choose seller...</option>
                  {SELLERS.map((s) => (
                    <option key={s.id} value={s.id}>{s.name} ({s.lga})</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sand-type" className="input-label">Sand type</label>
                <select id="sand-type" className="input text-ink bg-white" defaultValue="">
                  <option value="" disabled>Choose sand type...</option>
                  <option>Sharp Sand</option>
                  <option>Plaster Sand</option>
                  <option>Filling Sand</option>
                </select>
              </div>

              <div>
                <label htmlFor="truck" className="input-label">Truck size</label>
                <select id="truck" className="input text-ink bg-white" defaultValue="">
                  <option value="" disabled>Choose truck size...</option>
                  <option value="5t">5 tonnes ({fmt(18500)} / load)</option>
                  <option value="10t">10 tonnes ({fmt(32000)} / load)</option>
                </select>
              </div>

              <div>
                <label htmlFor="slot" className="input-label">
                  <span className="flex items-center gap-2">
                    <Calendar size={16} />
                    Delivery slot
                  </span>
                </label>
                <select id="slot" className="input text-ink bg-white" defaultValue="">
                  <option value="" disabled>Choose slot...</option>
                  <option>Wednesday 19 Nov &middot; Morning (8:00 &ndash; 12:00)</option>
                  <option>Wednesday 19 Nov &middot; Afternoon (12:00 &ndash; 17:00)</option>
                  <option>Thursday 20 Nov &middot; Morning (8:00 &ndash; 12:00)</option>
                </select>
              </div>
            </div>
          </section>

          {/* Delivery address */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-4">Delivery address</h2>
            <div className="space-y-5">
              <div>
                <label htmlFor="lga" className="input-label">LGA</label>
                <select id="lga" className="input text-ink bg-white" defaultValue="">
                  <option value="" disabled>Choose LGA...</option>
                  {LGAS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="town" className="input-label">Town or area</label>
                <input id="town" type="text" placeholder="e.g. Kpirikpiri" className="input" />
              </div>
              <div>
                <label htmlFor="landmark" className="input-label">
                  Landmark description
                  <span className="text-danger ml-1" aria-hidden>*</span>
                </label>
                <textarea
                  id="landmark"
                  rows={3}
                  placeholder='e.g. "Opposite the market, blue gate"'
                  className="input h-auto py-3 leading-relaxed resize-none"
                />
              </div>
            </div>
          </section>

          {/* Payment */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-4">Payment</h2>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
              <Info size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-800">Payment link by SMS</p>
                <p className="text-sm text-amber-700 mt-0.5">
                  After you save this order, we will send the caller an SMS with a payment link.
                  The order is not confirmed until they pay.
                </p>
              </div>
            </div>
          </section>

        </div>
      </main>

      <div
        className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-6 pt-4"
        style={{ background: "linear-gradient(to top, rgba(251,246,236,1) 0%, rgba(251,246,236,0) 100%)" }}
      >
        <div className="page-wrapper max-w-sm mx-auto">
          <button className="btn-primary w-full">
            Save order &amp; send payment link
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
