import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mountain, Waves, Layers, Info } from "lucide-react";

export const metadata: Metadata = { title: "Add listing" };

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

const LGAS = [
  "Abakaliki","Afikpo North","Afikpo South","Ebonyi",
  "Ezza North","Ezza South","Ikwo","Ishielu","Ivo",
  "Izzi","Ohaukwu","Ohaozara","Onicha",
];

const SAND_TYPES = [
  { value: "sharp",   label: "Sharp Sand",   igbo: "Nkume Oji", Icon: Mountain, hint: "Coarse, angular — concrete and block work." },
  { value: "plaster", label: "Plaster Sand", igbo: "Nkume Ede", Icon: Waves,    hint: "Fine-grained — plastering and rendering." },
  { value: "filling", label: "Filling Sand", igbo: "Nkume Olu", Icon: Layers,   hint: "Soft, loose — filling and levelling." },
];

export default function NewListingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/seller/listings" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Listings</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Add listing</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper max-w-sm mx-auto space-y-7">

          {/* Sand type */}
          <section>
            <h2 className="text-base font-bold text-ink mb-3">Sand type</h2>
            <div className="space-y-2">
              {SAND_TYPES.map(({ value, label, igbo, Icon, hint }) => (
                <label
                  key={value}
                  className="flex items-start gap-3 p-4 rounded-2xl border-2 border-ink-100 bg-white cursor-pointer hover:border-river-200 has-[:checked]:border-river has-[:checked]:bg-river-50 transition-fast"
                >
                  <input type="radio" name="sandType" value={value} className="mt-1 accent-river flex-shrink-0" />
                  <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-river" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">{label} <span className="font-normal text-ink-400 text-xs">({igbo})</span></p>
                    <p className="text-xs text-ink-400 mt-0.5">{hint}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* Pricing */}
          <section>
            <h2 className="text-base font-bold text-ink mb-4">Pricing</h2>
            <div className="space-y-4">
              {[{ id: "p5t", label: "Price per 5-tonne load", ph: "21000" }, { id: "p10t", label: "Price per 10-tonne load", ph: "36000" }].map(({ id, label, ph }) => (
                <div key={id}>
                  <label htmlFor={id} className="input-label">{label}</label>
                  <div className="flex items-stretch gap-2">
                    <div className="flex items-center px-4 bg-white border border-ink-200 rounded-2xl text-sm font-bold text-ink-500 flex-shrink-0 select-none h-13">₦</div>
                    <input id={id} type="number" inputMode="numeric" placeholder={ph} min={1000} step={500} className="input flex-1" />
                  </div>
                </div>
              ))}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
                <Info size={13} className="text-river flex-shrink-0 mt-0.5" />
                <p className="text-xs text-ink-600 leading-relaxed">SandLink deducts a 6% platform fee. Your payout is 94% of the price you set.</p>
              </div>
            </div>
          </section>

          {/* Minimum order */}
          <section>
            <label htmlFor="minOrder" className="input-label">Minimum order (loads)</label>
            <select id="minOrder" className="input text-ink bg-white" defaultValue="1">
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} load{n > 1 ? "s" : ""}</option>)}
            </select>
          </section>

          {/* LGA coverage */}
          <section>
            <h2 className="text-base font-bold text-ink mb-2">Delivery coverage</h2>
            <p className="text-xs text-ink-400 mb-3">Select every LGA you can deliver this sand type to.</p>
            <div className="grid grid-cols-2 gap-2">
              {LGAS.map((lga) => (
                <label key={lga} className="flex items-center gap-2.5 p-3 bg-white rounded-xl border border-ink-100 cursor-pointer hover:border-river hover:bg-river-50/30 transition-fast">
                  <input type="checkbox" name="lgas" value={lga} className="w-4 h-4 accent-river flex-shrink-0" />
                  <span className="text-sm font-semibold text-ink">{lga}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Description */}
          <section>
            <label htmlFor="desc" className="input-label">Description <span className="font-normal text-ink-400">(optional)</span></label>
            <textarea id="desc" rows={3} className="input h-auto py-3 leading-relaxed resize-none" placeholder="Describe your sand quality, sourcing, or any other detail&hellip;" />
          </section>

        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto flex gap-3">
          <Link href="/seller/listings" className="h-12 px-5 flex items-center justify-center border border-ink-200 text-ink-600 font-semibold rounded-2xl hover:bg-ink-50 transition-fast text-sm flex-shrink-0">Cancel</Link>
          <button className="btn-primary flex-1">Add listing <ArrowRight size={18} className="ml-auto" /></button>
        </div>
      </div>
    </div>
  );
}
