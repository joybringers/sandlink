import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, CheckCircle2, XCircle, Camera, MapPin,
  User, FileText, AlertTriangle, ArrowRight
} from "lucide-react";

export const metadata: Metadata = { title: "Verify seller — field visit" };

const SELLER = {
  name: "Mama Chioma Sand",
  owner: "Chioma Nwachukwu",
  address: "Kpirikpiri area, Abakaliki",
  lga: "Ebonyi LGA",
  sandTypes: ["Sharp Sand", "Filling Sand"],
};

const CHECKS = [
  { id: "c1", label: "Seller present at the stated address" },
  { id: "c2", label: "Physical sand stock visible on site" },
  { id: "c3", label: "Sand type matches what was declared" },
  { id: "c4", label: "Owner’s face matches the submitted ID photo" },
  { id: "c5", label: "No signs of operation under a false name or address" },
  { id: "c6", label: "Site can safely receive and dispatch a 5T or 10T truck" },
];

export default function AgentVerifySellerPage() {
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
            <h1 className="text-base font-bold text-ink truncate">Verify seller</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-36">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          {/* Seller to visit */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-4">Seller to visit</h2>
            <div className="space-y-3">
              {[
                { Icon: User,     label: "Business", value: SELLER.name },
                { Icon: User,     label: "Owner",    value: SELLER.owner },
                { Icon: MapPin,   label: "Address",  value: SELLER.address },
                { Icon: MapPin,   label: "LGA",      value: SELLER.lga },
              ].map((r) => (
                <div key={r.label} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-river-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <r.Icon size={14} className="text-river" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-400">{r.label}</p>
                    <p className="text-sm font-semibold text-ink mt-0.5">{r.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-ink-100">
              <p className="text-xs text-ink-400 mb-2">Sand types requested</p>
              <div className="flex flex-wrap gap-2">
                {SELLER.sandTypes.map((s) => (
                  <span key={s} className="badge-blue">{s}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Reminder */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              Complete this form <strong>while you are on site</strong>. Take photos before you leave.
            </p>
          </div>

          {/* Site checklist */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-4">Site checklist</h2>
            <div className="space-y-3">
              {CHECKS.map((c) => (
                <label key={c.id} className="flex items-start gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-5 h-5 mt-0.5 accent-river flex-shrink-0" />
                  <span className="text-base text-ink-700 group-hover:text-ink transition-fast">{c.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Site photos */}
          <div>
            <label className="input-label">Site photos</label>
            <p className="text-sm text-ink-400 mb-3">
              Photograph the sand stock, the seller, and the site entrance.
            </p>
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

          {/* Sand type observations */}
          <div>
            <label htmlFor="sand-obs" className="input-label">Sand type observations</label>
            <textarea
              id="sand-obs"
              rows={2}
              placeholder="e.g. Stock is predominantly sharp sand. Filling sand pile is small."
              className="input h-auto py-3 leading-relaxed resize-none"
            />
          </div>

          {/* Overall assessment */}
          <div>
            <p className="input-label mb-3">Overall assessment</p>
            <div className="flex gap-3">
              <button className="flex-1 h-12 flex items-center justify-center gap-2 bg-green-50 text-green-700 font-semibold rounded-xl border border-green-200 hover:bg-green-100 transition-fast">
                <CheckCircle2 size={18} />
                Site passes
              </button>
              <button className="flex-1 h-12 flex items-center justify-center gap-2 bg-red-50 text-danger font-semibold rounded-xl border border-red-100 hover:bg-red-100 transition-fast">
                <XCircle size={18} />
                Site fails
              </button>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="input-label">
              Field notes
              <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
            </label>
            <textarea
              id="notes"
              rows={3}
              placeholder="e.g. Owner was present. Referred to documentation issue to admin for follow-up."
              className="input h-auto py-3 leading-relaxed resize-none"
            />
          </div>

          {/* Document review */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-3">Documents on file</h2>
            <p className="text-sm text-ink-500 mb-4">
              You cannot view the original files here. Confirm whether the owner’s physical ID matches what was submitted.
            </p>
            <div className="flex gap-3">
              <button className="flex-1 h-11 flex items-center justify-center gap-2 bg-green-50 text-green-700 font-semibold rounded-xl border border-green-200 text-sm hover:bg-green-100 transition-fast">
                <FileText size={16} />
                ID matches
              </button>
              <button className="flex-1 h-11 flex items-center justify-center gap-2 bg-red-50 text-danger font-semibold rounded-xl border border-red-100 text-sm hover:bg-red-100 transition-fast">
                <XCircle size={16} />
                Does not match
              </button>
            </div>
          </div>

        </div>
      </main>

      {/* Sticky submit */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto">
          <button className="btn-primary w-full">
            Submit field report
            <ArrowRight size={18} />
          </button>
          <p className="text-xs text-ink-400 text-center mt-2">
            Your report is sent to the admin queue immediately.
          </p>
        </div>
      </div>

    </div>
  );
}
