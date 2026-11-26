import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, CheckCircle2, AlertTriangle, Camera,
  Clock, MapPin, Phone, User, ChevronRight, FileText
} from "lucide-react";

export const metadata: Metadata = { title: "Field report" };

const REPORT = {
  id: "RPT-0041",
  agent: "Adaeze Offor",
  agentPhone: "+234 806 XXX XXXX",
  type: "verify",
  typeLabel: "Seller verification",
  title: "Mama Chioma Sand — site visit",
  lga: "Ebonyi",
  location: "Mmasi Layout, off Presco Road, Ebonyi",
  submitted: "17 Nov 2026, 04:12 pm",
  ref: "sv-001",
  urgent: true,
  status: "new",
  statusLabel: "New",
  checklist: [
    { label: "Sand stock visible on site",             passed: true },
    { label: "Volume matches what seller declared",    passed: true },
    { label: "Access road suitable for 5T/10T truck",  passed: true },
    { label: "Seller ID matches platform record",      passed: true },
    { label: "No competing platform branding visible", passed: true },
    { label: "Site is active and operational",         passed: true },
  ],
  siteAssessment: "passes",
  finding: "Site is genuine and operational. Sand stock confirmed. Access road is passable for all truck sizes. Recommend approval.",
  photos: 3,
};

export default function AdminReportDetailPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/admin/reports"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Reports</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink truncate">{REPORT.id}</h1>
          </div>
          {REPORT.urgent && <span className="badge-red">Urgent</span>}
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper max-w-2xl mx-auto space-y-6">

          {/* Report header */}
          <div className="card p-5">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <CheckCircle2 size={20} className="text-river" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-ink-400 font-semibold uppercase tracking-wide">{REPORT.typeLabel}</p>
                <h2 className="text-base font-bold text-ink mt-0.5">{REPORT.title}</h2>
                {REPORT.ref && (
                  <Link
                    href={`/admin/sellers/verify`}
                    className="inline-flex items-center gap-1 mt-1 text-xs font-semibold text-river hover:underline"
                  >
                    Ref: {REPORT.ref}
                    <ChevronRight size={12} />
                  </Link>
                )}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { Icon: MapPin, text: `${REPORT.lga} · ${REPORT.location}` },
                { Icon: Clock,  text: REPORT.submitted },
              ].map((r) => (
                <div key={r.text} className="flex items-start gap-2">
                  <r.Icon size={13} className="text-ink-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-ink-500 leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Agent */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Field agent</h2>
            </div>
            <div className="px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center">
                  <User size={16} className="text-river" />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{REPORT.agent}</p>
                  <p className="text-xs text-ink-400">{REPORT.agentPhone}</p>
                </div>
              </div>
              <a
                href={`tel:${REPORT.agentPhone}`}
                className="flex items-center gap-1.5 text-sm font-semibold text-river hover:underline"
              >
                <Phone size={13} />
                Call
              </a>
            </div>
          </div>

          {/* Photos */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-ink">Photos</h2>
              <span className="text-sm text-ink-400">{REPORT.photos} uploaded</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {Array.from({ length: REPORT.photos }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square bg-ink-100 rounded-xl flex items-center justify-center"
                >
                  <Camera size={20} className="text-ink-300" />
                </div>
              ))}
            </div>
          </div>

          {/* Checklist */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Site checklist</h2>
            </div>
            <div className="divide-y divide-ink-100">
              {REPORT.checklist.map((item) => (
                <div key={item.label} className="px-5 py-3.5 flex items-center gap-3">
                  {item.passed ? (
                    <CheckCircle2 size={16} className="text-success flex-shrink-0" />
                  ) : (
                    <AlertTriangle size={16} className="text-danger flex-shrink-0" />
                  )}
                  <p className="text-sm text-ink">{item.label}</p>
                </div>
              ))}
            </div>
            <div className={`px-5 py-3.5 border-t border-ink-100 ${REPORT.siteAssessment === "passes" ? "bg-green-50" : "bg-red-50"}`}>
              <p className={`text-sm font-bold ${REPORT.siteAssessment === "passes" ? "text-success" : "text-danger"}`}>
                Agent assessment: site {REPORT.siteAssessment}
              </p>
            </div>
          </div>

          {/* Finding */}
          <div className="card p-5">
            <div className="flex items-start gap-3">
              <FileText size={16} className="text-river flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-ink mb-2">Agent finding</p>
                <p className="text-sm text-ink-700 leading-relaxed">{REPORT.finding}</p>
              </div>
            </div>
          </div>

          {/* Staff note */}
          <div>
            <label htmlFor="note" className="input-label">Staff note</label>
            <textarea
              id="note"
              rows={3}
              placeholder="Add an internal note for the team&hellip;"
              className="input h-auto py-3 leading-relaxed resize-none"
            />
          </div>

        </div>
      </main>

      {/* Admin actions */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-2xl mx-auto flex gap-3">
          <button className="flex-1 h-12 flex items-center justify-center gap-2 border-2 border-ink-200 text-ink-600 font-semibold rounded-2xl hover:bg-ink-50 transition-fast text-sm">
            Mark reviewed
          </button>
          <button className="flex-1 h-12 flex items-center justify-center gap-2 bg-river text-white font-semibold rounded-2xl hover:bg-river-700 transition-fast text-sm">
            <CheckCircle2 size={16} />
            Mark actioned
          </button>
        </div>
      </div>

    </div>
  );
}
