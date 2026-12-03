"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle, Package, Camera,
  ArrowRight, Info, CheckCircle2
} from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

const ORDER = {
  id: "SL-2026-00799",
  sand: "Plaster Sand",
  seller: "Chukwuemeka Sand",
  amount: 31200,
  delivered: "14 Nov 2026",
};

const REASONS = [
  { id: "r1", label: "Wrong sand type delivered" },
  { id: "r2", label: "Quantity was less than ordered" },
  { id: "r3", label: "Sand was not delivered at all" },
  { id: "r4", label: "Sand quality is very poor" },
  { id: "r5", label: "Driver was rude or behaved badly" },
  { id: "r6", label: "Other reason" },
];

function fmt(n: number) {
  return "\u20A6" + n.toLocaleString("en-NG");
}

export default function RaiseDisputePage() {
  const [reason, setReason]       = useState("");
  const [description, setDesc]    = useState("");
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = reason !== "" && description.trim().length > 10;

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4">
        <div className="page-wrapper mx-auto text-center space-y-5">
          <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={36} className="text-amber-500" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Dispute submitted</h2>
            <p className="text-sm text-ink-500 mt-2 leading-relaxed">
              Your case has been logged. We aim to resolve disputes within{" "}
              <span className="font-semibold text-ink">48 hours</span>.
              Your payment remains in escrow until resolved.
            </p>
          </div>
          <div className="card p-4 text-left">
            <p className="text-xs text-ink-400 mb-1">Case reference</p>
            <p className="text-sm font-bold text-ink">DSP-2026-00441</p>
          </div>
          <Link href="/orders" className="btn-primary inline-flex">
            Back to my orders
            <ArrowRight size={18} className="ml-1" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar title="Raise a dispute" back={{ href: "/order/tracking" }} />

      <main className="flex-1 px-4 py-6 pb-36">
        <div className="page-wrapper mx-auto space-y-6">

          <div>
            <h1 className="text-2xl font-bold text-ink">Something went wrong?</h1>
            <p className="text-ink-500 mt-1">
              Tell us what happened and we will investigate. You have 24 hours from delivery to raise a dispute.
            </p>
          </div>

          {/* Order card */}
          <div className="card p-5 flex items-center gap-3">
            <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <Package size={18} className="text-river" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-ink-400">{ORDER.id}{' \u00B7 '}{ORDER.delivered}</p>
              <p className="text-base font-bold text-ink">{ORDER.sand}</p>
              <p className="text-sm text-ink-500">{ORDER.seller}{' \u00B7 '}{fmt(ORDER.amount)}</p>
            </div>
          </div>

          {/* Escrow notice */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
            <Info size={18} className="text-river flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-river">Your payment is still in escrow</p>
              <p className="text-sm text-ink-600 mt-0.5">
                Money will not be released to the seller while this dispute is open.
              </p>
            </div>
          </div>

          {/* Reason */}
          <div>
            <p className="input-label mb-3">
              What is the problem?
              <span className="text-danger ml-1" aria-hidden>*</span>
            </p>
            <div className="space-y-2">
              {REASONS.map((r) => (
                <label
                  key={r.id}
                  className={`flex items-center gap-3 p-4 bg-white rounded-2xl border-2 cursor-pointer transition-fast ${
                    reason === r.id
                      ? "border-river bg-river-50/40"
                      : "border-ink-100 hover:border-river hover:bg-river-50/20"
                  }`}
                >
                  <input
                    type="radio"
                    name="reason"
                    value={r.id}
                    checked={reason === r.id}
                    onChange={() => setReason(r.id)}
                    className="w-5 h-5 accent-river flex-shrink-0"
                  />
                  <span className="text-sm font-semibold text-ink">{r.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="desc" className="input-label">
              Describe what happened
              <span className="text-danger ml-1" aria-hidden>*</span>
            </label>
            <textarea
              id="desc"
              rows={4}
              value={description}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="e.g. The driver delivered Sharp Sand but I ordered Plaster Sand. I checked the bags and they are clearly labelled as Sharp Sand."
              className="input h-auto py-3 leading-relaxed resize-none"
            />
            {description.trim().length > 0 && description.trim().length <= 10 && (
              <p className="text-xs text-danger mt-1">Please provide more detail (at least 10 characters).</p>
            )}
          </div>

          {/* Photo evidence */}
          <div>
            <label className="input-label">
              Photos
              <span className="text-sm font-normal text-ink-400 ml-1">(optional but recommended)</span>
            </label>
            <p className="text-sm text-ink-400 mb-3">
              A photo of the delivered sand makes it much easier to resolve your dispute quickly.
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

          {/* Warning */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              False disputes may result in your account being suspended.
              Only raise a dispute if there is a genuine problem.
            </p>
          </div>

        </div>
      </main>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper mx-auto space-y-3">
          <button
            className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={!canSubmit}
            onClick={() => canSubmit && setSubmitted(true)}
          >
            Submit dispute
            <ArrowRight size={18} className="ml-auto" />
          </button>
          <p className="text-xs text-ink-400 text-center">
            We aim to resolve disputes within 48 hours.
            Our team may call you or send a field agent to inspect.
          </p>
        </div>
      </div>

    </div>
  );
}