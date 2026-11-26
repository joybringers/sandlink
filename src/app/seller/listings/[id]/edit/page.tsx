import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mountain, Building2, Paintbrush2, Info } from "lucide-react";

export const metadata: Metadata = { title: "Edit listing" };

const LISTING = {
  id: "sharp-sand",
  sand: "Sharp Sand",
  igbo: "Nkume Oji",
  Icon: Mountain,
  price5t: 21000,
  price10t: 36000,
  minOrder: 1,
  description: "Coarse, angular sand suitable for concrete mixing and block work.",
  available: true,
};

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

const CURRENT_LGAS = ["Abakaliki", "Ebonyi", "Izzi"];

export default function EditListingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/seller/listings"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Listings</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Edit listing</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper max-w-sm mx-auto space-y-7">

          {/* Sand type (read-only) */}
          <div className="card p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <LISTING.Icon size={18} className="text-river" />
            </div>
            <div>
              <p className="text-sm font-bold text-ink">{LISTING.sand}</p>
              <p className="text-xs text-ink-400">{LISTING.igbo}</p>
            </div>
            <span className="ml-auto text-xs text-ink-400">Sand type cannot be changed</span>
          </div>

          {/* Pricing */}
          <section>
            <h2 className="text-base font-bold text-ink mb-4">Pricing</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="price5t" className="input-label">Price per 5-tonne load</label>
                <div className="flex items-stretch gap-2">
                  <div className="flex items-center px-4 bg-white border border-ink-200 rounded-2xl text-sm font-bold text-ink-500 flex-shrink-0 select-none h-13">
                    ₦
                  </div>
                  <input
                    id="price5t"
                    type="number"
                    inputMode="numeric"
                    defaultValue={LISTING.price5t}
                    min={1000}
                    step={500}
                    className="input flex-1"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="price10t" className="input-label">Price per 10-tonne load</label>
                <div className="flex items-stretch gap-2">
                  <div className="flex items-center px-4 bg-white border border-ink-200 rounded-2xl text-sm font-bold text-ink-500 flex-shrink-0 select-none h-13">
                    ₦
                  </div>
                  <input
                    id="price10t"
                    type="number"
                    inputMode="numeric"
                    defaultValue={LISTING.price10t}
                    min={1000}
                    step={500}
                    className="input flex-1"
                  />
                </div>
              </div>

              {/* Platform fee notice */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
                <Info size={13} className="text-river flex-shrink-0 mt-0.5" />
                <p className="text-xs text-ink-600 leading-relaxed">
                  SandLink deducts a 6% platform fee from each order. Your payout is 94% of the price you set.
                </p>
              </div>
            </div>
          </section>

          {/* Minimum order */}
          <section>
            <label htmlFor="minOrder" className="input-label">Minimum order (loads)</label>
            <select id="minOrder" className="input text-ink bg-white" defaultValue={LISTING.minOrder}>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n} load{n > 1 ? "s" : ""}</option>
              ))}
            </select>
          </section>

          {/* Description */}
          <section>
            <label htmlFor="desc" className="input-label">
              Description
              <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
            </label>
            <textarea
              id="desc"
              rows={3}
              defaultValue={LISTING.description}
              className="input h-auto py-3 leading-relaxed resize-none"
            />
          </section>

          {/* Delivery coverage */}
          <section>
            <h2 className="text-base font-bold text-ink mb-3">Delivery coverage</h2>
            <p className="text-xs text-ink-400 mb-3">Select every LGA you can deliver this sand type to.</p>
            <div className="grid grid-cols-2 gap-2">
              {LGAS.map((lga) => (
                <label
                  key={lga}
                  className="flex items-center gap-2.5 p-3 bg-white rounded-xl border border-ink-100 cursor-pointer hover:border-river hover:bg-river-50/30 transition-fast"
                >
                  <input
                    type="checkbox"
                    name="lgas"
                    value={lga}
                    defaultChecked={CURRENT_LGAS.includes(lga)}
                    className="w-4 h-4 accent-river flex-shrink-0"
                  />
                  <span className="text-sm font-semibold text-ink">{lga}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Availability toggle */}
          <section>
            <h2 className="text-base font-bold text-ink mb-3">Availability</h2>
            <div className="card p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">Listing active</p>
                <p className="text-xs text-ink-400 mt-0.5">Buyers can place orders for this sand type.</p>
              </div>
              <div className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked={LISTING.available} id="active" />
                <label
                  htmlFor="active"
                  className="w-12 h-6 bg-ink-200 peer-checked:bg-river rounded-full cursor-pointer transition-fast after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:w-5 after:h-5 after:transition-fast peer-checked:after:translate-x-6"
                />
              </div>
            </div>
          </section>

          {/* Danger zone */}
          <section className="pt-2">
            <button className="w-full h-11 flex items-center justify-center gap-2 border border-dashed border-danger text-danger text-sm font-semibold rounded-2xl hover:bg-red-50 transition-fast">
              Delete this listing
            </button>
          </section>

        </div>
      </main>

      {/* Sticky footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto flex gap-3">
          <Link
            href="/seller/listings"
            className="h-12 px-5 flex items-center justify-center border border-ink-200 text-ink-600 font-semibold rounded-2xl hover:bg-ink-50 transition-fast text-sm flex-shrink-0"
          >
            Cancel
          </Link>
          <button className="btn-primary flex-1">
            Save changes
            <ArrowRight size={18} className="ml-auto" />
          </button>
        </div>
      </div>

    </div>
  );
}
