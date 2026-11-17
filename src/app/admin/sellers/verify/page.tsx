import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, CheckCircle2, XCircle, AlertTriangle,
  FileText, User, MapPin, Phone, ExternalLink
} from "lucide-react";

export const metadata: Metadata = { title: "Verify seller" };

const SELLER = {
  name: "Mama Chioma Sand",
  owner: "Chioma Nwachukwu",
  phone: "+234 803 XXX XXXX",
  lga: "Ebonyi",
  businessType: "Individual",
  submittedAt: "16 Nov 2026, 10:42 am",
  waitingHours: 23,
  sandTypes: ["Sharp Sand", "Filling Sand"],
  docs: [
    { id: "id",   label: "Government-issued ID", type: "NIN card",         file: "mama_chioma_nin.jpg",   pages: 1 },
    { id: "util", label: "Utility bill",          type: "EEDC bill Oct 26", file: "mama_chioma_bill.jpg",  pages: 1 },
  ],
  previousApplications: 0,
};

export default function SellerVerifyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/admin/sellers"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Back to queue</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink truncate">Verify: {SELLER.name}</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-36">
        <div className="page-wrapper max-w-2xl mx-auto space-y-6">

          {/* Urgency banner */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertTriangle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-800">Waiting {SELLER.waitingHours} hours</p>
              <p className="text-sm text-amber-700">
                Target is 24 hours. This application is approaching the deadline.
              </p>
            </div>
          </div>

          {/* Seller details */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink mb-5">Seller details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { Icon: User,    label: "Business name",  value: SELLER.name },
                { Icon: User,    label: "Owner",          value: SELLER.owner },
                { Icon: Phone,   label: "Phone",          value: SELLER.phone },
                { Icon: MapPin,  label: "LGA",            value: SELLER.lga },
                { Icon: FileText, label: "Business type", value: SELLER.businessType },
                { Icon: FileText, label: "Submitted",     value: SELLER.submittedAt },
              ].map((r) => (
                <div key={r.label} className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <r.Icon size={16} className="text-ink-400" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-400">{r.label}</p>
                    <p className="text-base font-semibold text-ink mt-0.5">{r.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-5 border-t border-ink-100">
              <p className="text-xs text-ink-400 mb-2">Sand types requested</p>
              <div className="flex flex-wrap gap-2">
                {SELLER.sandTypes.map((s) => (
                  <span key={s} className="badge-blue">{s}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-ink-100">
              <h2 className="text-lg font-bold text-ink">Documents to review</h2>
              <p className="text-sm text-ink-500 mt-0.5">
                Open each document. Check it is genuine, matches the seller name, and is not expired.
              </p>
            </div>
            <div className="divide-y divide-ink-100">
              {SELLER.docs.map((doc) => (
                <div key={doc.id} className="px-6 py-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                        <FileText size={18} className="text-river" />
                      </div>
                      <div>
                        <p className="text-base font-bold text-ink">{doc.label}</p>
                        <p className="text-sm text-ink-500">{doc.type}</p>
                        <p className="text-xs text-ink-400 mt-0.5">{doc.file} &middot; {doc.pages} page</p>
                      </div>
                    </div>
                    <button className="flex items-center gap-1.5 text-sm font-semibold text-river hover:underline flex-shrink-0">
                      Open
                      <ExternalLink size={14} />
                    </button>
                  </div>

                  {/* Per-document decision */}
                  <div className="mt-4 flex gap-3">
                    <button className="flex-1 h-10 flex items-center justify-center gap-2 bg-green-50 text-green-700 font-semibold rounded-xl text-sm hover:bg-green-100 transition-fast border border-green-200">
                      <CheckCircle2 size={16} />
                      Looks genuine
                    </button>
                    <button className="flex-1 h-10 flex items-center justify-center gap-2 bg-red-50 text-danger font-semibold rounded-xl text-sm hover:bg-red-100 transition-fast border border-red-100">
                      <XCircle size={16} />
                      Problem
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Checklist */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink mb-4">Verification checklist</h2>
            <div className="space-y-3">
              {[
                "Name on ID matches the owner name given",
                "ID is not expired",
                "ID is from an accepted source (NIN, voter's card, passport, driver's licence)",
                "Utility bill or business doc shows the same LGA as stated",
                "No signs of tampering or digital editing on any document",
                "No previous failed applications for this phone number",
              ].map((item, i) => (
                <label key={i} className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-5 h-5 mt-0.5 accent-river flex-shrink-0"
                  />
                  <span className="text-base text-ink-700 group-hover:text-ink transition-fast">{item}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="input-label">
              Notes for this decision
              <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
            </label>
            <textarea
              id="notes"
              rows={3}
              placeholder="e.g. ID expired — asked seller to resubmit with renewed NIN card"
              className="input h-auto py-3 leading-relaxed resize-none"
            />
            <p className="text-xs text-ink-400 mt-2">
              Your notes are stored in the audit log. The seller will see a summary if rejected.
            </p>
          </div>

        </div>
      </main>

      {/* Sticky decision bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-2xl mx-auto">
          <div className="flex gap-3">
            <button className="flex-1 h-13 flex items-center justify-center gap-2 bg-green-600 text-white font-bold rounded-2xl hover:bg-green-700 transition-fast text-base">
              <CheckCircle2 size={20} />
              Approve seller
            </button>
            <button className="flex-1 h-13 flex items-center justify-center gap-2 bg-white border-2 border-danger text-danger font-bold rounded-2xl hover:bg-red-50 transition-fast text-base">
              <XCircle size={20} />
              Reject
            </button>
          </div>
          <p className="text-xs text-ink-400 text-center mt-3">
            Approving sends the seller an SMS and makes their listing live.
            Rejecting sends a reason by SMS.
          </p>
        </div>
      </div>

    </div>
  );
}
