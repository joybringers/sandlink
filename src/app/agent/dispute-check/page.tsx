import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Camera, MapPin, Package, Phone,
  CheckCircle2, XCircle, AlertTriangle, ArrowRight, User
} from "lucide-react";

export const metadata: Metadata = { title: "Dispute check — field visit" };

const DISPUTE = {
  id: "DSP-2026-00041",
  orderId: "SL-2026-00799",
  reason: "Wrong sand type delivered",
  buyer: { name: "Nnamdi Ezenwachi", phone: "+234 807 XXX XXXX", address: "Kpirikpiri, Abakaliki", lga: "Abakaliki" },
  seller: { name: "Chukwuemeka Sand", phone: "+234 801 XXX XXXX" },
  claimed: "Buyer claims Sharp Sand was delivered instead of ordered Plaster Sand",
};

const EVIDENCE_CHECKS = [
  { id: "e1", label: "Sand is physically present at the site" },
  { id: "e2", label: "Sand type appears to match the buyer’s claim (wrong type)" },
  { id: "e3", label: "Quantity appears consistent with one full 10T load" },
  { id: "e4", label: "No evidence the sand was used or removed before inspection" },
  { id: "e5", label: "Buyer showed me the original order confirmation SMS" },
];

export default function AgentDisputeCheckPage() {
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
            <h1 className="text-base font-bold text-ink truncate">Dispute check</h1>
          </div>
          <span className="badge-orange">Open</span>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-36">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          {/* Dispute overview */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-4">Dispute details</h2>
            <div className="space-y-3">
              {[
                { Icon: Package, label: "Dispute",    value: DISPUTE.id },
                { Icon: Package, label: "Order",      value: DISPUTE.orderId },
                { Icon: AlertTriangle, label: "Reason", value: DISPUTE.reason },
              ].map((r) => (
                <div key={r.label} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <r.Icon size={14} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-400">{r.label}</p>
                    <p className="text-sm font-semibold text-ink mt-0.5">{r.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-ink-50 rounded-xl">
              <p className="text-xs text-ink-500 font-medium uppercase tracking-wide mb-1">Buyer claims</p>
              <p className="text-sm text-ink-700">{DISPUTE.claimed}</p>
            </div>
          </div>

          {/* Parties */}
          <div className="card overflow-hidden">
            <div className="px-5 py-3 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Contact parties</h2>
            </div>
            <div className="divide-y divide-ink-100">
              {[
                { role: "Buyer",  ...DISPUTE.buyer,  bg: "bg-river-50",  iconColor: "text-river" },
                { role: "Seller", ...DISPUTE.seller, bg: "bg-sand-50",   iconColor: "text-sand" },
              ].map((p) => (
                <div key={p.role} className="px-5 py-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 ${p.bg} rounded-xl flex items-center justify-center`}>
                      <User size={16} className={p.iconColor} />
                    </div>
                    <div>
                      <p className="text-xs text-ink-400">{p.role}</p>
                      <p className="text-sm font-bold text-ink">{p.name}</p>
                    </div>
                  </div>
                  <a href={`tel:${p.phone}`} className="flex items-center gap-1.5 text-sm font-semibold text-river hover:underline">
                    <Phone size={14} />
                    Call
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Site */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-3">Site to inspect</h2>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin size={16} className="text-ink-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">{DISPUTE.buyer.address}</p>
                <p className="text-xs text-ink-400 mt-0.5">LGA: {DISPUTE.buyer.lga}</p>
              </div>
            </div>
          </div>

          {/* Reminder */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              Complete this form <strong>while you are on site</strong> with the sand visible.
              Photographs are mandatory for a dispute decision.
            </p>
          </div>

          {/* Evidence checklist */}
          <div className="card p-5">
            <h2 className="text-base font-bold text-ink mb-4">Evidence checklist</h2>
            <div className="space-y-3">
              {EVIDENCE_CHECKS.map((c) => (
                <label key={c.id} className="flex items-start gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-5 h-5 mt-0.5 accent-river flex-shrink-0" />
                  <span className="text-base text-ink-700 group-hover:text-ink transition-fast">{c.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Photos */}
          <div>
            <label className="input-label">Photos of sand on site</label>
            <p className="text-sm text-ink-400 mb-3">
              Take close-up and wide-angle shots of the delivered sand.
              Include the site and anything that identifies the material.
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

          {/* Finding */}
          <div>
            <p className="input-label mb-3">Your finding</p>
            <div className="space-y-3">
              {[
                { id: "f1", label: "Buyer’s claim is supported — wrong sand or short quantity", color: "river" },
                { id: "f2", label: "Claim is not supported — sand matches the order", color: "green" },
                { id: "f3", label: "Cannot determine — sand has been moved or used", color: "amber" },
              ].map((f) => (
                <label key={f.id} className="flex items-start gap-3 cursor-pointer group p-3 rounded-xl border border-ink-100 hover:bg-ink-50 transition-fast">
                  <input type="radio" name="finding" className="w-5 h-5 mt-0.5 accent-river flex-shrink-0" />
                  <span className="text-sm text-ink-700 leading-snug">{f.label}</span>
                </label>
              ))}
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
              rows={4}
              placeholder="Describe what you saw, any conversation with the buyer or seller, and anything unusual."
              className="input h-auto py-3 leading-relaxed resize-none"
            />
          </div>

          {/* Recommendation */}
          <div>
            <p className="input-label mb-3">Recommended outcome</p>
            <div className="flex gap-3">
              <button className="flex-1 h-12 flex items-center justify-center gap-2 bg-green-50 text-green-700 font-semibold rounded-xl border border-green-200 text-sm hover:bg-green-100 transition-fast">
                <CheckCircle2 size={16} />
                Refund buyer
              </button>
              <button className="flex-1 h-12 flex items-center justify-center gap-2 bg-river-50 text-river font-semibold rounded-xl border border-river-100 text-sm hover:bg-river-100 transition-fast">
                <XCircle size={16} />
                Release to seller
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
            Admin will make the final decision based on your report.
          </p>
        </div>
      </div>

    </div>
  );
}
