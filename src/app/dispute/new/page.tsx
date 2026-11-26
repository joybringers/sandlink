"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, AlertTriangle, CheckCircle2 } from "lucide-react";

type DisputeType = "not_delivered" | "wrong_quantity" | "wrong_grade" | "other";

const DISPUTE_TYPES: { value: DisputeType; label: string; sub: string }[] = [
  { value: "not_delivered",  label: "Sand not delivered",   sub: "Driver confirmed delivery but sand never arrived." },
  { value: "wrong_quantity", label: "Wrong quantity",        sub: "Less sand was delivered than ordered." },
  { value: "wrong_grade",    label: "Wrong sand type",       sub: "A different grade or type of sand was delivered." },
  { value: "other",          label: "Other issue",           sub: "Something else went wrong with this order." },
];

export default function RaiseDisputePage() {
  const [selected, setSelected] = useState<DisputeType | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const orderId = "SL-2026-00812";
  const sellerName = "Mama Chioma Sand";

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4">
        <div className="page-wrapper max-w-sm mx-auto text-center space-y-5">
          <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={36} className="text-amber-500" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Dispute raised</h2>
            <p className="text-sm text-ink-500 mt-2 leading-relaxed">
              Your dispute has been submitted. Our team will review it within 24 hours. Your payment remains in escrow until the dispute is resolved.
            </p>
          </div>
          <p className="text-xs text-ink-400">Reference: D-049</p>
          <Link href="/orders" className="btn-primary inline-flex">
            Back to my orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href={`/order/track/${orderId}`}
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Order</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Raise a dispute</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          {/* Order summary */}
          <div className="card p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertTriangle size={18} className="text-amber-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-ink">{orderId}</p>
                <p className="text-sm text-ink-500 mt-0.5">{sellerName}</p>
              </div>
            </div>
          </div>

          {/* Escrow notice */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertTriangle size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-ink-700 leading-relaxed">
              Your payment is held in escrow and will <span className="font-bold">not</span> be released to the seller while this dispute is open. SandLink will review and resolve within 48 hours.
            </p>
          </div>

          {/* Dispute type */}
          <section>
            <h2 className="text-base font-bold text-ink mb-3">What went wrong?</h2>
            <div className="space-y-2">
              {DISPUTE_TYPES.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setSelected(t.value)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-fast ${
                    selected === t.value
                      ? "border-river bg-river-50"
                      : "border-ink-100 bg-white hover:border-river-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      selected === t.value ? "border-river" : "border-ink-200"
                    }`}>
                      {selected === t.value && <div className="w-2 h-2 rounded-full bg-river" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ink">{t.label}</p>
                      <p className="text-xs text-ink-400 mt-0.5">{t.sub}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Details */}
          {selected && (
            <section>
              <label htmlFor="details" className="input-label">
                Tell us more
                <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
              </label>
              <textarea
                id="details"
                rows={4}
                placeholder="Describe what happened in as much detail as you can&hellip;"
                className="input h-auto py-3 leading-relaxed resize-none"
              />
              <p className="text-xs text-ink-400 mt-1.5">
                Our team may contact you on {" "}+234 802 XXX XXXX for more information.
              </p>
            </section>
          )}

        </div>
      </main>

      {/* Sticky submit */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto flex gap-3">
          <Link
            href={`/order/track/${orderId}`}
            className="h-12 px-5 flex items-center justify-center border border-ink-200 text-ink-600 font-semibold rounded-2xl hover:bg-ink-50 transition-fast text-sm flex-shrink-0"
          >
            Cancel
          </Link>
          <button
            className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={!selected}
            onClick={() => selected && setSubmitted(true)}
          >
            Submit dispute
            <ArrowRight size={18} className="ml-auto" />
          </button>
        </div>
      </div>

    </div>
  );
}
