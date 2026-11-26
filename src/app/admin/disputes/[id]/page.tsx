"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, AlertTriangle, Package, Truck, Phone,
  CheckCircle2, ChevronRight, Shield
} from "lucide-react";

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const DISPUTE = {
  id: "D-049",
  orderId: "SL-2026-00812",
  typeLabel: "Sand not delivered",
  raised: "15 Nov 2026, 12:08 pm",
  amount: 42000,
  buyer:  { name: "Emeka Eze",        phone: "+234 802 XXX XXXX" },
  seller: { name: "Mama Chioma Sand", id: "mama-chioma",  phone: "+234 806 XXX XXXX" },
  driver: { name: "Ikenna Nweze",     id: "ikenna-nweze", phone: "+234 803 XXX XXXX" },
  description:
    "Driver confirmed delivery via SMS code but buyer insists sand never arrived at the site. No one was present to receive at time of reported delivery.",
};

const RESOLUTION_OPTIONS = [
  { value: "refund",      label: "Full refund to buyer",   sub: "Release escrow back to buyer. Deduct from seller." },
  { value: "release",     label: "Release to seller",      sub: "Payment proceeds normally. Dispute unfounded." },
  { value: "split",       label: "Split payment",          sub: "Partial refund to buyer, partial release to seller." },
  { value: "re_delivery", label: "Order re-delivery",      sub: "Arrange a fresh delivery for the same order." },
];

export default function AdminDisputeDetailPage() {
  const [resolution, setResolution] = useState<string | null>(null);
  const [resolved, setResolved] = useState(false);

  if (resolved) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4">
        <div className="page-wrapper max-w-sm mx-auto text-center space-y-5">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={36} className="text-success" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Dispute resolved</h2>
            <p className="text-sm text-ink-500 mt-2">
              {DISPUTE.id} has been resolved. All parties will be notified by SMS.
            </p>
          </div>
          <Link href="/admin/disputes" className="btn-primary inline-flex">
            Back to disputes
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
            href="/admin/disputes"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Disputes</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">{DISPUTE.id}</h1>
          </div>
          <span className="badge-red">Open</span>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-28">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {/* Summary card */}
          <div className="card p-5">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 bg-amber-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <AlertTriangle size={20} className="text-amber-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-ink">{DISPUTE.typeLabel}</p>
                <p className="text-xs text-ink-400 mt-0.5">
                  {DISPUTE.orderId} · Raised {DISPUTE.raised}
                </p>
              </div>
              <Link
                href={`/admin/orders/${DISPUTE.orderId}`}
                className="text-xs font-semibold text-river hover:underline flex-shrink-0"
              >
                View order
              </Link>
            </div>
            <div className="mt-4 pt-4 border-t border-ink-100 flex items-center gap-2">
              <Shield size={14} className="text-river" />
              <span className="text-sm text-ink-500">Escrow held:</span>
              <span className="text-sm font-bold text-river">{fmt(DISPUTE.amount)}</span>
            </div>
          </div>

          {/* Buyer description */}
          <div className="card p-5">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">
              Buyer&apos;s account
            </p>
            <p className="text-sm text-ink leading-relaxed">{DISPUTE.description}</p>
          </div>

          {/* Parties */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Parties</h2>
            </div>
            <div className="divide-y divide-ink-100">
              {[
                { label: "Buyer",  name: DISPUTE.buyer.name,  phone: DISPUTE.buyer.phone,  href: null },
                { label: "Seller", name: DISPUTE.seller.name, phone: DISPUTE.seller.phone, href: `/admin/sellers/${DISPUTE.seller.id}` },
                { label: "Driver", name: DISPUTE.driver.name, phone: DISPUTE.driver.phone, href: `/admin/drivers/${DISPUTE.driver.id}` },
              ].map((p) => (
                <div key={p.label} className="px-5 py-3.5 flex items-center gap-3">
                  <p className="text-xs text-ink-400 w-10 flex-shrink-0">{p.label}</p>
                  <p className="text-sm font-semibold text-ink flex-1">{p.name}</p>
                  <div className="flex items-center gap-3">
                    <a
                      href={`tel:${p.phone}`}
                      className="flex items-center gap-1 text-sm font-semibold text-river hover:underline"
                    >
                      <Phone size={12} />
                      Call
                    </a>
                    {p.href && (
                      <Link href={p.href} className="text-ink-300 hover:text-ink transition-fast">
                        <ChevronRight size={14} />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resolution options */}
          <section>
            <h2 className="text-base font-bold text-ink mb-3">Resolution</h2>
            <div className="space-y-2">
              {RESOLUTION_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setResolution(opt.value)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-fast ${
                    resolution === opt.value
                      ? "border-river bg-river-50"
                      : "border-ink-100 bg-white hover:border-river-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        resolution === opt.value ? "border-river" : "border-ink-200"
                      }`}
                    >
                      {resolution === opt.value && (
                        <div className="w-2 h-2 rounded-full bg-river" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ink">{opt.label}</p>
                      <p className="text-xs text-ink-400 mt-0.5">{opt.sub}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* Sticky footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-2xl mx-auto flex gap-3">
          <Link
            href="/admin/disputes"
            className="h-12 px-5 flex items-center justify-center border border-ink-200 text-ink-600 font-semibold rounded-2xl hover:bg-ink-50 transition-fast text-sm flex-shrink-0"
          >
            Cancel
          </Link>
          <button
            className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={!resolution}
            onClick={() => resolution && setResolved(true)}
          >
            <CheckCircle2 size={16} />
            Resolve dispute
          </button>
        </div>
      </div>

    </div>
  );
}
