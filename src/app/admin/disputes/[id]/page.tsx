import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, AlertTriangle, User, Package, MessageSquare,
  CheckCircle2, XCircle, ChevronRight, Phone, FileText
} from "lucide-react";

export const metadata: Metadata = { title: "Dispute" };

const DISPUTE = {
  id: "DSP-2026-00041",
  orderId: "SL-2026-00799",
  raised: "15 Nov 2026, 03:18 pm",
  age: "1 day",
  status: "open",
  reason: "Wrong sand type delivered",
  buyer: { name: "Nnamdi Ezenwachi", phone: "+234 807 XXX XXXX" },
  seller: { name: "Chukwuemeka Sand", phone: "+234 801 XXX XXXX" },
  order: { sand: "Plaster Sand", truck: "10T load", amount: 31200, delivered: "14 Nov 2026" },
  messages: [
    {
      from: "buyer",
      text: "I ordered Plaster Sand but they brought Sharp Sand. The bags are clearly labelled. I cannot use this for my plastering work.",
      time: "15 Nov, 03:18 pm",
    },
    {
      from: "seller",
      text: "I dispatched Plaster Sand as ordered. The driver may have mixed up loads. I am willing to send the correct sand tomorrow.",
      time: "15 Nov, 04:45 pm",
    },
    {
      from: "buyer",
      text: "I want a refund. I already hired labourers who showed up today and had nothing to do.",
      time: "15 Nov, 06:02 pm",
    },
  ],
};

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

export default function DisputePage() {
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
            <h1 className="text-base font-bold text-ink truncate">{DISPUTE.id}</h1>
          </div>
          <span className="badge-orange">Open</span>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-40">
        <div className="page-wrapper max-w-2xl mx-auto space-y-6">

          {/* Summary banner */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertTriangle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-800">
                {DISPUTE.reason} &mdash; raised {DISPUTE.age} ago
              </p>
              <p className="text-sm text-amber-700">
                Order {DISPUTE.orderId} &middot; {DISPUTE.order.sand} &middot; {fmt(DISPUTE.order.amount)}
              </p>
            </div>
          </div>

          {/* Parties */}
          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-ink-100">
              <h2 className="text-lg font-bold text-ink">Parties</h2>
            </div>
            <div className="divide-y divide-ink-100">
              {[
                { role: "Buyer", ...DISPUTE.buyer, color: "bg-river-50", iconColor: "text-river" },
                { role: "Seller", ...DISPUTE.seller, color: "bg-sand-50", iconColor: "text-sand" },
              ].map((p) => (
                <div key={p.role} className="px-6 py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl ${p.color} flex items-center justify-center flex-shrink-0`}>
                      <User size={18} className={p.iconColor} />
                    </div>
                    <div>
                      <p className="text-xs text-ink-400">{p.role}</p>
                      <p className="text-base font-bold text-ink">{p.name}</p>
                      <p className="text-sm text-ink-500">{p.phone}</p>
                    </div>
                  </div>
                  <a
                    href={`tel:${p.phone}`}
                    className="flex items-center gap-1.5 text-sm font-semibold text-river hover:underline flex-shrink-0"
                  >
                    <Phone size={14} />
                    Call
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Order details */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink mb-4">Order details</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Order", value: DISPUTE.orderId },
                { label: "Sand type", value: DISPUTE.order.sand },
                { label: "Truck", value: DISPUTE.order.truck },
                { label: "Amount paid", value: fmt(DISPUTE.order.amount) },
                { label: "Delivered", value: DISPUTE.order.delivered },
                { label: "Dispute raised", value: DISPUTE.raised },
              ].map((r) => (
                <div key={r.label}>
                  <p className="text-xs text-ink-400">{r.label}</p>
                  <p className="text-base font-semibold text-ink mt-0.5">{r.value}</p>
                </div>
              ))}
            </div>
            <Link
              href={`/order/tracking?id=${DISPUTE.orderId}`}
              className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-river hover:underline"
            >
              <Package size={14} />
              View full order
              <ChevronRight size={14} />
            </Link>
          </div>

          {/* Evidence */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-ink mb-3">Evidence</h2>
            <div className="space-y-3">
              <button className="w-full h-11 flex items-center gap-3 border border-dashed border-ink-200 rounded-xl px-4 text-sm font-semibold text-ink-500 hover:bg-ink-50 transition-fast">
                <FileText size={16} className="text-ink-400" />
                Delivery photo from driver
                <ChevronRight size={14} className="ml-auto text-ink-300" />
              </button>
              <button className="w-full h-11 flex items-center gap-3 border border-dashed border-ink-200 rounded-xl px-4 text-sm font-semibold text-ink-500 hover:bg-ink-50 transition-fast">
                <FileText size={16} className="text-ink-400" />
                Buyer-uploaded photo
                <span className="ml-auto badge-gray text-xs">Pending</span>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div>
            <h2 className="text-lg font-bold text-ink mb-3">Messages</h2>
            <div className="space-y-3">
              {DISPUTE.messages.map((m, i) => (
                <div
                  key={i}
                  className={`card p-4 ${m.from === "buyer" ? "ml-0 mr-8" : "ml-8 mr-0"}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`text-xs font-bold uppercase tracking-wide ${
                      m.from === "buyer" ? "text-river" : "text-sand"
                    }`}>
                      {m.from === "buyer" ? DISPUTE.buyer.name : DISPUTE.seller.name}
                    </span>
                    <span className="text-xs text-ink-400">{m.time}</span>
                  </div>
                  <p className="text-sm text-ink-700 leading-relaxed">{m.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Staff note */}
          <div>
            <label htmlFor="staff-note" className="input-label">
              Staff note
              <span className="text-sm font-normal text-ink-400 ml-1">(internal, not shown to parties)</span>
            </label>
            <textarea
              id="staff-note"
              rows={3}
              placeholder="e.g. Called buyer — confirmed wrong sand. Seller agreed to refund. Approving refund."
              className="input h-auto py-3 leading-relaxed resize-none"
            />
          </div>

        </div>
      </main>

      {/* Sticky decision bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-2xl mx-auto space-y-3">
          <div className="flex gap-3">
            <button className="flex-1 h-13 flex items-center justify-center gap-2 bg-green-600 text-white font-bold rounded-2xl hover:bg-green-700 transition-fast text-base">
              <CheckCircle2 size={20} />
              Refund buyer
            </button>
            <button className="flex-1 h-13 flex items-center justify-center gap-2 bg-river text-white font-bold rounded-2xl hover:bg-river-700 transition-fast text-base">
              <MessageSquare size={20} />
              Release to seller
            </button>
          </div>
          <button className="w-full h-11 flex items-center justify-center gap-2 border border-ink-200 rounded-2xl text-sm font-semibold text-ink-600 hover:bg-ink-50 transition-fast">
            <XCircle size={16} />
            Close without action
          </button>
          <p className="text-xs text-ink-400 text-center">
            Refund returns {fmt(DISPUTE.order.amount)} to the buyer. Release pays the seller after the 6% fee.
          </p>
        </div>
      </div>

    </div>
  );
}
