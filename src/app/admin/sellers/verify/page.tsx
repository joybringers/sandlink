"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, CheckCircle2, XCircle, AlertTriangle,
  FileText, User, MapPin, Phone, ExternalLink, ChevronDown, Mail
} from "lucide-react";

const SELLER = {
  name: "Mama Chioma Sand",
  owner: "Chioma Nwachukwu",
  phone: "+234 803 XXX XXXX",
  email: "chioma.sand@gmail.com",
  lga: "Ebonyi",
  businessType: "Individual",
  submittedAt: "16 Nov 2026, 10:42 am",
  waitingHours: 23,
  sandTypes: ["Sharp Sand", "Filling Sand"],
  ninStatus: "unverified",
  docs: [
    { id: "id",   label: "Government-issued ID", type: "NIN card",         file: "mama_chioma_nin.jpg",   pages: 1 },
    { id: "util", label: "Utility bill",          type: "EEDC bill Oct 26", file: "mama_chioma_bill.jpg",  pages: 1 },
  ],
};

const CHECKLIST_ITEMS = [
  "Name on ID matches the owner name given",
  "ID is not expired",
  "ID is from an accepted source (NIN, voter\u2019s card, passport, driver\u2019s licence)",
  "Utility bill or business doc shows the same LGA as stated",
  "No signs of tampering or digital editing on any document",
  "No previous failed applications for this phone number",
];

const REJECT_REASONS = [
  "Documents expired or not accepted",
  "Name on ID does not match application",
  "Documents appear tampered or edited",
  "Incomplete application \u2014 missing required documents",
  "Duplicate application from same phone number",
  "Other (see notes)",
];

type DocDecision = "genuine" | "problem" | null;
type Screen = "review" | "reject-confirm" | "approved" | "rejected";

export default function SellerVerifyPage() {
  const router = useRouter();
  const [docDecisions, setDocDecisions] = useState<Record<string, DocDecision>>({});
  const [checklist, setChecklist] = useState<boolean[]>(CHECKLIST_ITEMS.map(() => false));
  const [notes, setNotes] = useState("");
  const [rejectReason, setRejectReason] = useState("");
  const [screen, setScreen] = useState<Screen>("review");

  function setDoc(id: string, val: DocDecision) {
    setDocDecisions((p) => ({ ...p, [id]: val }));
  }
  function toggleCheck(i: number) {
    setChecklist((p) => p.map((v, idx) => idx === i ? !v : v));
  }

  const hasProblems = Object.values(docDecisions).some((d) => d === "problem");
  const allDocsReviewed = SELLER.docs.every((d) => docDecisions[d.id] !== undefined && docDecisions[d.id] !== null);
  const checklistDone = checklist.every(Boolean);
  const canApprove = allDocsReviewed && !hasProblems && checklistDone;
  const canReject = rejectReason !== "";

  if (screen === "approved") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-5">
          <CheckCircle2 size={32} className="text-success" />
        </div>
        <h1 className="text-xl font-bold text-ink mb-2">Seller approved</h1>
        <p className="text-sm text-ink-500 mb-1">
          <span className="font-semibold text-ink">{SELLER.name}</span> has been approved.
        </p>
        <p className="text-sm text-ink-500 mb-6">
          An SMS has been sent to {SELLER.phone}. Their listings are now live.
        </p>
        <Link href="/admin/sellers" className="btn-primary inline-flex">
          Back to seller queue
          <ArrowLeft size={16} className="ml-auto" />
        </Link>
      </div>
    );
  }

  if (screen === "rejected") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4 text-center">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-5">
          <XCircle size={32} className="text-danger" />
        </div>
        <h1 className="text-xl font-bold text-ink mb-2">Application rejected</h1>
        <p className="text-sm text-ink-500 mb-1">
          <span className="font-semibold text-ink">{SELLER.name}</span> has been notified by SMS.
        </p>
        <p className="text-sm text-ink-500 mb-2">Reason sent: <span className="font-semibold text-ink">{rejectReason}</span></p>
        {notes && <p className="text-xs text-ink-400 mb-6 max-w-xs">Note: {notes}</p>}
        <Link href="/admin/sellers" className="btn-primary inline-flex">
          Back to seller queue
          <ArrowLeft size={16} className="ml-auto" />
        </Link>
      </div>
    );
  }

  if (screen === "reject-confirm") {
    return (
      <div className="min-h-screen flex flex-col bg-cream">
        <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
          <div className="page-wrapper flex items-center gap-3 h-16">
            <button onClick={() => setScreen("review")} className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
              <ArrowLeft size={20} />
              Back
            </button>
            <h1 className="text-base font-bold text-ink">Reject application</h1>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 pb-36">
          <div className="page-wrapper max-w-2xl mx-auto space-y-6">

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-red-50 border border-red-100">
              <AlertTriangle size={18} className="text-danger flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-danger">This will reject the application</p>
                <p className="text-sm text-ink-600 mt-0.5">
                  {SELLER.name} will receive an SMS with the reason. They may reapply after correcting the issue.
                </p>
              </div>
            </div>

            <div>
              <label className="input-label">Reason for rejection</label>
              <div className="space-y-2">
                {REJECT_REASONS.map((r) => (
                  <label key={r} className={`flex items-center gap-3 px-4 py-3 bg-white rounded-xl border-2 cursor-pointer transition-fast ${rejectReason === r ? "border-danger bg-red-50/40" : "border-ink-100 hover:border-ink-300"}`}>
                    <input type="radio" name="reason" value={r} checked={rejectReason === r} onChange={() => setRejectReason(r)} className="accent-red-600 w-4 h-4 flex-shrink-0" />
                    <span className="text-sm font-semibold text-ink">{r}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="reject-notes" className="input-label">
                Notes
                <span className="text-ink-400 font-normal ml-1">(optional)</span>
              </label>
              <textarea
                id="reject-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. ID expired — asked seller to resubmit with renewed NIN card"
                className="input h-auto py-3 leading-relaxed resize-none"
              />
            </div>

          </div>
        </main>
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
          <div className="page-wrapper max-w-2xl mx-auto flex gap-3">
            <button onClick={() => setScreen("review")} className="flex-1 h-13 flex items-center justify-center gap-2 bg-white border-2 border-ink-200 text-ink-600 font-bold rounded-2xl hover:bg-ink-50 transition-fast text-base">
              Cancel
            </button>
            <button
              onClick={() => setScreen("rejected")}
              disabled={!canReject}
              className="flex-1 h-13 flex items-center justify-center gap-2 bg-danger text-white font-bold rounded-2xl hover:opacity-90 transition-fast text-base disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <XCircle size={20} />
              Confirm rejection
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/admin/sellers" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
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

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertTriangle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-800">Waiting {SELLER.waitingHours} hours</p>
              <p className="text-sm text-amber-700">Target is 24 hours. This application is approaching the deadline.</p>
            </div>
          </div>

          {/* Seller details */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink mb-5">Seller details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { Icon: User,    label: "Business name", value: SELLER.name },
                { Icon: User,    label: "Owner",         value: SELLER.owner },
                { Icon: Phone,   label: "Phone",         value: SELLER.phone },
                { Icon: Mail,    label: "Email",         value: SELLER.email },
                { Icon: MapPin,  label: "LGA",           value: SELLER.lga },
                { Icon: FileText,label: "Submitted",     value: SELLER.submittedAt },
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
                {SELLER.sandTypes.map((s) => <span key={s} className="badge-blue">{s}</span>)}
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-ink-100 flex items-center gap-2">
              <div className={`text-xs font-semibold px-2.5 py-1 rounded-full ${SELLER.ninStatus === "verified" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                NIN: {SELLER.ninStatus === "verified" ? "Auto-verified" : "Not auto-verified \u2014 manual check required"}
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-ink-100">
              <h2 className="text-lg font-bold text-ink">Documents to review</h2>
              <p className="text-sm text-ink-500 mt-0.5">Open each document and mark your decision.</p>
            </div>
            <div className="divide-y divide-ink-100">
              {SELLER.docs.map((doc) => {
                const dec = docDecisions[doc.id];
                return (
                  <div key={doc.id} className="px-6 py-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${dec === "genuine" ? "bg-green-50" : dec === "problem" ? "bg-red-50" : "bg-river-50"}`}>
                          <FileText size={18} className={dec === "genuine" ? "text-success" : dec === "problem" ? "text-danger" : "text-river"} />
                        </div>
                        <div>
                          <p className="text-base font-bold text-ink">{doc.label}</p>
                          <p className="text-sm text-ink-500">{doc.type}</p>
                          <p className="text-xs text-ink-400 mt-0.5">{doc.file} &middot; {doc.pages} page</p>
                        </div>
                      </div>
                      <button className="flex items-center gap-1.5 text-sm font-semibold text-river hover:underline flex-shrink-0">
                        Open <ExternalLink size={14} />
                      </button>
                    </div>
                    <div className="mt-4 flex gap-3">
                      <button
                        onClick={() => setDoc(doc.id, "genuine")}
                        className={`flex-1 h-10 flex items-center justify-center gap-2 font-semibold rounded-xl text-sm transition-fast border ${dec === "genuine" ? "bg-green-600 text-white border-green-600" : "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"}`}
                      >
                        <CheckCircle2 size={16} />
                        Looks genuine
                      </button>
                      <button
                        onClick={() => setDoc(doc.id, "problem")}
                        className={`flex-1 h-10 flex items-center justify-center gap-2 font-semibold rounded-xl text-sm transition-fast border ${dec === "problem" ? "bg-danger text-white border-danger" : "bg-red-50 text-danger border-red-100 hover:bg-red-100"}`}
                      >
                        <XCircle size={16} />
                        Problem
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Checklist */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink mb-4">Verification checklist</h2>
            <div className="space-y-3">
              {CHECKLIST_ITEMS.map((item, i) => (
                <label key={i} className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={checklist[i]}
                    onChange={() => toggleCheck(i)}
                    className="w-5 h-5 mt-0.5 accent-river flex-shrink-0"
                  />
                  <span className={`text-base transition-fast ${checklist[i] ? "text-ink line-through decoration-ink-300" : "text-ink-700 group-hover:text-ink"}`}>
                    {item}
                  </span>
                </label>
              ))}
            </div>
            {checklistDone && (
              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-success">
                <CheckCircle2 size={16} />
                Checklist complete
              </div>
            )}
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
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. ID expired \u2014 asked seller to resubmit with renewed NIN card"
              className="input h-auto py-3 leading-relaxed resize-none"
            />
            <p className="text-xs text-ink-400 mt-2">
              Your notes are stored in the audit log. The seller will see a summary if rejected.
            </p>
          </div>

          {!canApprove && allDocsReviewed && !hasProblems && (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200">
              <AlertTriangle size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-800">Complete the verification checklist above before approving.</p>
            </div>
          )}
          {hasProblems && (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50 border border-red-100">
              <XCircle size={14} className="text-danger flex-shrink-0 mt-0.5" />
              <p className="text-xs text-danger">One or more documents have been flagged as a problem. You must reject this application.</p>
            </div>
          )}

        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-2xl mx-auto">
          <div className="flex gap-3">
            <button
              onClick={() => setScreen("approved")}
              disabled={!canApprove}
              className="flex-1 h-13 flex items-center justify-center gap-2 bg-green-600 text-white font-bold rounded-2xl hover:bg-green-700 transition-fast text-base disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <CheckCircle2 size={20} />
              Approve seller
            </button>
            <button
              onClick={() => setScreen("reject-confirm")}
              className="flex-1 h-13 flex items-center justify-center gap-2 bg-white border-2 border-danger text-danger font-bold rounded-2xl hover:bg-red-50 transition-fast text-base"
            >
              <XCircle size={20} />
              Reject
            </button>
          </div>
          <p className="text-xs text-ink-400 text-center mt-3">
            Approving sends the seller an SMS and makes their listing live. Rejecting sends a reason by SMS.
          </p>
        </div>
      </div>

    </div>
  );
}