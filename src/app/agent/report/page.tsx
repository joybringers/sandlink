import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Camera, ArrowRight, FileText,
  MapPin, Clock
} from "lucide-react";

export const metadata: Metadata = { title: "Field report" };

const REPORT_TYPES = [
  { id: "rt1", label: "Seller site visit",         sub: "Routine or follow-up inspection" },
  { id: "rt2", label: "Dispute inspection",         sub: "On-site evidence gathering" },
  { id: "rt3", label: "Market price check",         sub: "Current sand prices in LGA" },
  { id: "rt4", label: "Road or access issue",       sub: "Delivery access problem" },
  { id: "rt5", label: "Other field observation",    sub: "Anything else worth reporting" },
];

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

export default function AgentReportPage() {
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
            <h1 className="text-base font-bold text-ink">Write a report</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-36">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          <div>
            <h2 className="text-2xl font-bold text-ink">Field report</h2>
            <p className="text-ink-500 mt-1">Report observations from the field. All reports go directly to the admin queue.</p>
          </div>

          {/* Report type */}
          <div>
            <p className="input-label mb-3">Report type</p>
            <div className="space-y-2">
              {REPORT_TYPES.map((r) => (
                <label
                  key={r.id}
                  className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-ink-100 cursor-pointer hover:border-river hover:bg-river-50/30 transition-fast"
                >
                  <input
                    type="radio"
                    name="report-type"
                    value={r.id}
                    className="w-5 h-5 mt-0.5 accent-river flex-shrink-0"
                  />
                  <div>
                    <p className="text-base font-semibold text-ink">{r.label}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{r.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="space-y-5">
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

            <div>
              <label htmlFor="location-desc" className="input-label">Specific location</label>
              <input
                id="location-desc"
                type="text"
                placeholder="e.g. Kpirikpiri area, near the main market"
                className="input"
              />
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

          {/* Title */}
          <div>
            <label htmlFor="title" className="input-label">Report title</label>
            <input
              id="title"
              type="text"
              placeholder="Short description of what you are reporting"
              className="input"
            />
          </div>

          {/* Body */}
          <div>
            <label htmlFor="body" className="input-label">
              Full report
              <span className="text-danger ml-1" aria-hidden>*</span>
            </label>
            <textarea
              id="body"
              rows={6}
              placeholder="Describe what you observed, who you spoke to, what was said, any measurements or quantities, and your recommendation for action."
              className="input h-auto py-3 leading-relaxed resize-none"
            />
          </div>

          {/* Photos */}
          <div>
            <label className="input-label">
              Photos
              <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="aspect-square border-2 border-dashed border-ink-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-ink-50 transition-fast"
                >
                  <Camera size={22} className="text-ink-300 mb-1" />
                  <p className="text-xs text-ink-400">Add photo</p>
                </div>
              ))}
            </div>
          </div>

          {/* Timestamp notice */}
          <div className="flex items-center gap-2 text-xs text-ink-400">
            <Clock size={13} />
            <span>Report will be stamped with today’s date and time when submitted.</span>
          </div>

          {/* Urgency */}
          <div>
            <p className="input-label mb-3">Urgency</p>
            <div className="flex gap-3">
              {[
                { id: "u1", label: "Normal",         sub: "Admin reviews in regular queue" },
                { id: "u2", label: "Urgent",         sub: "Flag for immediate attention" },
              ].map((u) => (
                <label
                  key={u.id}
                  className="flex-1 flex items-start gap-3 p-4 bg-white rounded-2xl border border-ink-100 cursor-pointer hover:border-river hover:bg-river-50/30 transition-fast"
                >
                  <input type="radio" name="urgency" value={u.id} className="w-5 h-5 mt-0.5 accent-river flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-ink">{u.label}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{u.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Sticky submit */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto">
          <button className="btn-primary w-full">
            <FileText size={18} />
            Submit report
            <ArrowRight size={18} className="ml-auto" />
          </button>
        </div>
      </div>

    </div>
  );
}
