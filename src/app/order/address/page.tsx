import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Info, Phone } from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "Delivery address" };

export default function AddressPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar
        back={{ href: "/order/checkout" }}
        step={{ current: 2, total: 3 }}
        title="Address"
      />

      <main className="flex-1 px-4 py-6 pb-32">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          <div>
            <h1 className="text-2xl font-bold text-ink">Where do we deliver?</h1>
            <p className="text-ink-600 mt-1">Describe your site clearly so the driver finds it.</p>
          </div>

          {/* LGA */}
          <div>
            <label htmlFor="lga" className="input-label">Your LGA</label>
            <select id="lga" className="input text-ink bg-white" defaultValue="">
              <option value="" disabled>Choose your LGA...</option>
              {[
                "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
                "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
                "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
              ].map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>

          {/* Town */}
          <div>
            <label htmlFor="town" className="input-label">Town or area</label>
            <input
              id="town"
              type="text"
              placeholder="e.g. Kpirikpiri, Achara Layout"
              className="input"
              autoComplete="address-level2"
            />
          </div>

          {/* Landmark (required) */}
          <div>
            <label htmlFor="landmark" className="input-label">
              Landmark description
              <span className="text-danger ml-1" aria-hidden>*</span>
            </label>
            <textarea
              id="landmark"
              rows={3}
              placeholder='e.g. "Opposite the market, blue gate" or "Behind Ebonyi State University main gate"'
              className="input h-auto py-3 leading-relaxed resize-none"
              aria-required
            />
            <p className="text-sm text-ink-400 mt-2">
              Required. No pin needed &mdash; a clear description is enough.
            </p>
          </div>

          {/* Map pin (optional) */}
          <div>
            <label className="input-label flex items-center gap-2">
              <MapPin size={16} className="text-ink-400" />
              Map pin
              <span className="text-sm font-normal text-ink-400">(optional)</span>
            </label>
            <button
              className="w-full h-40 card flex flex-col items-center justify-center gap-3
                         text-river hover:shadow-card-hover transition-all border-2 border-dashed border-river-200"
            >
              <MapPin size={28} className="text-river-300" />
              <span className="text-base font-semibold">Tap to drop a pin</span>
              <span className="text-sm text-ink-400">We will open a map</span>
            </button>
            <div className="mt-2 flex items-start gap-1.5 text-sm text-ink-400">
              <Info size={14} className="flex-shrink-0 mt-0.5" />
              <span>A pin helps the driver but the description above is what they will read first.</span>
            </div>
          </div>

          {/* Site contact (optional) */}
          <div>
            <label htmlFor="contact" className="input-label flex items-center gap-2">
              <Phone size={16} className="text-ink-400" />
              Site contact number
              <span className="text-sm font-normal text-ink-400">(optional)</span>
            </label>
            <input
              id="contact"
              type="tel"
              inputMode="tel"
              placeholder="+234 80X XXX XXXX"
              className="input"
              autoComplete="tel"
            />
            <p className="text-sm text-ink-400 mt-2">
              The driver will call this number if you are not at the site.
              They can also give the delivery code to the site contact.
            </p>
          </div>
        </div>
      </main>

      {/* Sticky CTA */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-6 pt-4"
        style={{ background: "linear-gradient(to top, rgba(251,246,236,1) 0%, rgba(251,246,236,0) 100%)" }}
      >
        <div className="page-wrapper max-w-sm mx-auto">
          <Link href="/order/pay" className="btn-primary">
            Next: Check and pay
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
