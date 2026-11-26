import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, FileText, Camera, MapPin,
  Clock, ChevronRight, AlertTriangle, CheckCircle2, Search
} from "lucide-react";

export const metadata: Metadata = { title: "Field reports" };

type ReportStatus = "new" | "reviewed" | "actioned";
type ReportType = "verify" | "dispute" | "photo" | "market" | "road" | "other";

const REPORTS: {
  id: string;
  agent: string;
  type: ReportType;
  typeLabel: string;
  title: string;
  lga: string;
  submitted: string;
  ageHours: number;
  status: ReportStatus;
  statusLabel: string;
  ref?: string;
  urgent: boolean;
}[] = [
  { id: "RPT-0041", agent: "Adaeze Offor",   type: "verify",   typeLabel: "Seller verify",    title: "Mama Chioma Sand — site visit",           lga: "Ebonyi",    submitted: "17 Nov, 04:12 pm", ageHours: 20, status: "new",      statusLabel: "New",       ref: "sv-001", urgent: true },
  { id: "RPT-0040", agent: "Adaeze Offor",   type: "dispute",  typeLabel: "Dispute check",    title: "Order SL-2026-00799 — wrong sand type",    lga: "Abakaliki", submitted: "16 Nov, 02:45 pm", ageHours: 44, status: "new",      statusLabel: "New",       ref: "DSP-2026-00041", urgent: true },
  { id: "RPT-0039", agent: "Chukwudi Orji",  type: "photo",    typeLabel: "Photos",           title: "Nwosu Building Materials site photos",          lga: "Izzi",      submitted: "15 Nov, 11:30 am", ageHours: 68, status: "reviewed", statusLabel: "Reviewed",  ref: "sv-002", urgent: false },
  { id: "RPT-0038", agent: "Adaeze Offor",   type: "market",   typeLabel: "Price check",      title: "Abakaliki market prices — Nov 2026",        lga: "Abakaliki", submitted: "14 Nov, 09:00 am", ageHours: 0,  status: "actioned", statusLabel: "Actioned",  urgent: false },
  { id: "RPT-0037", agent: "Chukwudi Orji",  type: "road",     typeLabel: "Road issue",       title: "Izzi Road Access — blocked route Nov 2026", lga: "Izzi",      submitted: "10 Nov, 03:30 pm", ageHours: 0,  status: "actioned", statusLabel: "Actioned",  urgent: false },
];

const TYPE_CONFIG: Record<ReportType, { bg: string; iconColor: string; Icon: typeof FileText }> = {
  verify:  { bg: "bg-river-50",  iconColor: "text-river",   Icon: CheckCircle2 },
  dispute: { bg: "bg-amber-50",  iconColor: "text-amber-500", Icon: AlertTriangle },
  photo:   { bg: "bg-ink-50",    iconColor: "text-ink-500", Icon: Camera },
  market:  { bg: "bg-green-50",  iconColor: "text-success", Icon: MapPin },
  road:    { bg: "bg-red-50",    iconColor: "text-danger",  Icon: MapPin },
  other:   { bg: "bg-ink-50",    iconColor: "text-ink-500", Icon: FileText },
};

export default function AdminReportsPage() {
  const newReports    = REPORTS.filter((r) => r.status === "new").length;
  const urgent        = REPORTS.filter((r) => r.urgent).length;

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/admin"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Admin</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Field reports</h1>
          </div>
          {urgent > 0 && (
            <span className="badge-red">{urgent} urgent</span>
          )}
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-6">

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "New",          value: newReports,              color: "text-river" },
              { label: "Urgent",       value: urgent,                  color: "text-danger" },
              { label: "Total agents", value: 2,                       color: "text-ink" },
            ].map((s) => (
              <div key={s.label} className="card p-4 text-center">
                <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                <p className="text-xs text-ink-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              placeholder="Search reports&hellip;"
              className="input pl-10"
            />
          </div>

          {/* Filter chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
            {["All", "New", "Verify", "Dispute", "Photos", "Reviewed"].map((f) => (
              <button
                key={f}
                className={`flex-shrink-0 h-9 px-4 rounded-full text-sm font-semibold border transition-fast ${
                  f === "All"
                    ? "bg-river text-white border-river"
                    : "bg-white text-ink-600 border-ink-200 hover:border-river hover:text-river"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Reports list */}
          <div className="space-y-3">
            {REPORTS.map((r) => {
              const cfg = TYPE_CONFIG[r.type];
              const TypeIcon = cfg.Icon;
              return (
                <Link
                  key={r.id}
                  href={`/admin/reports/${r.id}`}
                  className="card-hover block p-5"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                      <TypeIcon size={18} className={cfg.iconColor} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-ink truncate">{r.title}</p>
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          {r.urgent && <span className="badge-red">Urgent</span>}
                          {r.status === "new" && !r.urgent && <span className="badge-blue">New</span>}
                          {r.status === "reviewed" && <span className="badge-orange">Reviewed</span>}
                          {r.status === "actioned" && <span className="badge-green">Done</span>}
                        </div>
                      </div>
                      <p className="text-xs text-ink-400 mt-1">
                        {r.typeLabel} · {r.agent} · {r.lga}
                      </p>
                      {r.ref && (
                        <p className="text-xs text-river font-semibold mt-1">Ref: {r.ref}</p>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-ink-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 text-xs text-ink-400">
                      <Clock size={12} />
                      {r.submitted}
                      {r.ageHours > 0 && ` · ${r.ageHours}h ago`}
                    </div>
                    <div className="flex items-center gap-1 text-sm font-semibold text-river">
                      Review
                      <ChevronRight size={14} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

        </div>
      </main>

    </div>
  );
}
