import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, Minus, Plus, Upload } from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "New listing" };

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

export default function NewListingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar back={{ href: "/seller/listings", label: "My listings" }} title="New listing" />

      <main className="flex-1 px-4 py-6 pb-32">
        <div className="page-wrapper max-w-sm mx-auto space-y-7">

          <div>
            <h1 className="text-2xl font-bold text-ink">New listing</h1>
            <p className="text-ink-600 mt-1">Buyers will see this on the find sand page.</p>
          </div>

          {/* Sand type */}
          <div>
            <label htmlFor="sand-type" className="input-label">Sand type</label>
            <select id="sand-type" className="input text-ink bg-white" defaultValue="">
              <option value="" disabled>Choose sand type...</option>
              <option>Sharp Sand (Aja ike)</option>
              <option>Plaster Sand (Aja mgbado)</option>
              <option>Filling Sand (Aja olu)</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="desc" className="input-label">
              Short description
              <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
            </label>
            <textarea
              id="desc"
              rows={3}
              placeholder="e.g. Sharp sand from Izzi quarry. Good for block-making. Available same day in Abakaliki."
              className="input h-auto py-3 leading-relaxed resize-none"
            />
          </div>

          {/* Photos */}
          <div>
            <label className="input-label">
              Photos
              <span className="text-sm font-normal text-ink-400 ml-1">(optional but recommended)</span>
            </label>
            <div className="border-2 border-dashed border-ink-200 rounded-2xl p-6 text-center hover:border-river-300 transition-fast cursor-pointer">
              <Upload size={24} className="text-ink-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-ink">Tap to add photos</p>
              <p className="text-xs text-ink-400 mt-1">JPG or PNG. Up to 6 photos. Each under 5 MB.</p>
            </div>
            <p className="text-xs text-ink-400 mt-2 flex items-start gap-1.5">
              <Info size={12} className="flex-shrink-0 mt-0.5" />
              Listings with photos get more orders.
            </p>
          </div>

          {/* Prices */}
          <div>
            <label className="input-label">Price per load</label>
            <p className="text-sm text-ink-500 mb-3">
              Set the price for each truck size. Leave blank for &ldquo;on request&rdquo;.
            </p>
            <div className="space-y-3">
              {[
                { id: "price-5t",  label: "5 tonne truck (tipper)" },
                { id: "price-10t", label: "10 tonne truck" },
              ].map((p) => (
                <div key={p.id}>
                  <label htmlFor={p.id} className="text-sm font-medium text-ink-600 block mb-1.5">
                    {p.label}
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-500 font-semibold select-none">
                      {"₦"}
                    </span>
                    <input
                      id={p.id}
                      type="number"
                      inputMode="numeric"
                      placeholder="0"
                      className="input pl-9"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Minimum order */}
          <div>
            <label htmlFor="min-order" className="input-label">Minimum order (loads)</label>
            <div className="flex items-center gap-4">
              <button
                className="w-14 h-14 rounded-2xl bg-white border-2 border-ink-200 text-ink hover:border-river transition-fast flex items-center justify-center"
                aria-label="Decrease minimum"
              >
                <Minus size={22} />
              </button>
              <input
                id="min-order"
                type="number"
                min={1}
                defaultValue={1}
                className="flex-1 h-14 text-center text-xl font-bold bg-white border-2 border-river rounded-xl text-ink"
                aria-label="Minimum order in loads"
              />
              <button
                className="w-14 h-14 rounded-2xl bg-white border-2 border-ink-200 text-ink hover:border-river transition-fast flex items-center justify-center"
                aria-label="Increase minimum"
              >
                <Plus size={22} />
              </button>
            </div>
          </div>

          {/* Delivery LGAs */}
          <div>
            <label className="input-label">Delivery areas</label>
            <p className="text-sm text-ink-500 mb-3">
              Select the LGAs you will deliver to. You can add delivery fees per LGA later.
            </p>
            <div className="card divide-y divide-ink-100">
              {LGAS.map((l) => (
                <label
                  key={l}
                  className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-ink-50 transition-fast"
                >
                  <input type="checkbox" value={l} className="w-5 h-5 accent-river" />
                  <span className="text-base text-ink">{l}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Available days */}
          <div>
            <label className="input-label">Available days</label>
            <div className="flex flex-wrap gap-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <button
                  key={d}
                  className="h-10 px-4 rounded-xl border border-ink-200 text-sm font-medium text-ink hover:border-river hover:bg-river-50 transition-fast"
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Sticky CTA */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-6 pt-4"
        style={{ background: "linear-gradient(to top, rgba(251,246,236,1) 0%, rgba(251,246,236,0) 100%)" }}
      >
        <div className="page-wrapper max-w-sm mx-auto">
          <button className="btn-primary w-full">
            Save listing
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
