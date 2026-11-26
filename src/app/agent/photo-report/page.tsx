import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Camera, Upload, MapPin,
  ArrowRight, Info
} from "lucide-react";

export const metadata: Metadata = { title: "Photo report" };

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

const PHOTO_CATEGORIES = [
  { id: "pc1", label: "Seller site — sand stock",         sub: "Quantity and type visible" },
  { id: "pc2", label: "Seller site — access and entrance", sub: "Road and gate" },
  { id: "pc3", label: "Delivered sand at buyer site",           sub: "After drop-off" },
  { id: "pc4", label: "Disputed delivery",                      sub: "Evidence for dispute" },
  { id: "pc5", label: "Road or access issue",                   sub: "Blocked or damaged route" },
  { id: "pc6", label: "Other",                                  sub: "Any field observation" },
];

export default function AgentPhotoReportPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/agent"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">My tasks</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Photo report</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-36">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          <div>
            <h2 className="text-2xl font-bold text-ink">Upload site photos</h2>
            <p className="text-ink-500 mt-1">
              Attach photos with context so the admin team can act on them quickly.
            </p>
          </div>

          {/* Category */}
          <div>
            <p className="input-label mb-3">What are you photographing?</p>
            <div className="space-y-2">
              {PHOTO_CATEGORIES.map((c) => (
                <label
                  key={c.id}
                  className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-ink-100 cursor-pointer hover:border-river hover:bg-river-50/30 transition-fast"
                >
                  <input
                    type="radio"
                    name="category"
                    value={c.id}
                    className="w-5 h-5 mt-0.5 accent-river flex-shrink-0"
                  />
                  <div>
                    <p className="text-base font-semibold text-ink">{c.label}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{c.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Reference */}
          <div>
            <label htmlFor="ref" className="input-label">
              Related order or seller ID
              <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
            </label>
            <input
              id="ref"
              type="text"
              placeholder="e.g. SL-2026-00799 or sv-001"
              className="input"
            />
          </div>

          {/* Location */}
          <div>
            <label htmlFor="lga" className="input-label">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-ink-400" />
                LGA
              </span>
            </label>
            <select id="lga" className="input text-ink bg-white" defaultValue="">
              <option value="" disabled>Choose LGA&hellip;</option>
              {LGAS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>

          {/* Photos */}
          <div>
            <p className="input-label mb-3">
              Photos
              <span className="text-danger ml-1" aria-hidden>*</span>
            </p>

            {/* Primary capture */}
            <div className="border-2 border-dashed border-river-200 rounded-2xl p-10 text-center bg-river-50/30 hover:bg-river-50 transition-fast cursor-pointer mb-3">
              <Camera size={36} className="text-river-300 mx-auto mb-3" />
              <p className="text-base font-semibold text-ink">Take a photo</p>
              <p className="text-sm text-ink-500 mt-1">Tap to open your camera</p>
            </div>

            {/* Additional slots */}
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-square border-2 border-dashed border-ink-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-ink-50 transition-fast"
                >
                  <Camera size={18} className="text-ink-300" />
                </div>
              ))}
            </div>
            <p className="text-xs text-ink-400 mt-2">Add up to 5 photos total.</p>
          </div>

          {/* Gallery fallback */}
          <button className="w-full h-11 flex items-center justify-center gap-2 border border-ink-200 rounded-xl text-sm font-semibold text-ink-600 hover:bg-ink-50 transition-fast">
            <Upload size={16} />
            Upload from gallery instead
          </button>

          {/* Caption */}
          <div>
            <label htmlFor="caption" className="input-label">
              Caption
              <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
            </label>
            <textarea
              id="caption"
              rows={2}
              placeholder="Short description of what the photos show"
              className="input h-auto py-3 leading-relaxed resize-none"
            />
          </div>

          {/* Quality reminder */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
            <Info size={18} className="text-river flex-shrink-0 mt-0.5" />
            <ul className="text-sm text-ink-600 space-y-1">
              <li>Take photos in good light so details are visible</li>
              <li>Include a recognisable landmark or sign if possible</li>
              <li>Blurry or unclear photos may delay a decision</li>
            </ul>
          </div>

        </div>
      </main>

      {/* Sticky submit */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto">
          <button className="btn-primary w-full">
            <Camera size={18} />
            Submit photos
            <ArrowRight size={18} className="ml-auto" />
          </button>
        </div>
      </div>

    </div>
  );
}
