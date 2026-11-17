import type { Metadata } from "next";
import { Camera, Upload, CheckCircle2, ArrowRight } from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "Delivery proof" };

export default function DriverProofPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar back={{ href: "/driver/delivery", label: "My delivery" }} title="Delivery proof" />

      <main className="flex-1 px-4 py-6 pb-32">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          <div>
            <h1 className="text-2xl font-bold text-ink">Proof of delivery</h1>
            <p className="text-ink-600 mt-1">
              Take a photo of the unloaded sand at the site. This protects you if there is a dispute.
            </p>
          </div>

          {/* Photo upload */}
          <div>
            <label className="input-label">Photo of sand at the site</label>
            <div className="border-2 border-dashed border-river-200 rounded-2xl p-10 text-center bg-river-50/30 hover:bg-river-50 transition-fast cursor-pointer">
              <Camera size={36} className="text-river-300 mx-auto mb-3" />
              <p className="text-base font-semibold text-ink">Take a photo</p>
              <p className="text-sm text-ink-500 mt-1">Or tap to upload from your gallery</p>
            </div>
          </div>

          {/* What to photograph */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-3">What to include in the photo</h2>
            <div className="space-y-2.5">
              {[
                "The unloaded sand clearly visible",
                "The site address or a recognisable landmark",
                "The truck or its plate number if possible",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-river flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-ink-600">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Notes (optional) */}
          <div>
            <label htmlFor="notes" className="input-label">
              Notes
              <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
            </label>
            <textarea
              id="notes"
              rows={3}
              placeholder="e.g. Buyer was not at the site. Sand left by the gate as instructed."
              className="input h-auto py-3 leading-relaxed resize-none"
            />
          </div>

          {/* Upload from gallery */}
          <button className="w-full h-12 flex items-center justify-center gap-2 border border-ink-200 rounded-xl text-sm font-semibold text-ink-600 hover:bg-ink-50 transition-fast">
            <Upload size={18} />
            Upload from gallery instead
          </button>

        </div>
      </main>

      {/* Sticky CTA */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-6 pt-4"
        style={{ background: "linear-gradient(to top, rgba(251,246,236,1) 0%, rgba(251,246,236,0) 100%)" }}
      >
        <div className="page-wrapper max-w-sm mx-auto">
          <button className="btn-primary w-full">
            Submit proof and confirm delivery
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
