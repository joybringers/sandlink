import type { Metadata } from "next";
import Link from "next/link";
import {
  Star, Package, ArrowRight, CheckCircle2
} from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "Leave a review" };

const ORDER = {
  id: "SL-2026-00799",
  sand: "Plaster Sand",
  seller: "Chukwuemeka Sand",
  driver: "Emmanuel Nworie",
  delivered: "14 Nov 2026",
  amount: 31200,
};

const QUICK_TAGS_SELLER = [
  "Correct sand type", "Good quality", "On time", "Easy to contact",
  "Will order again",
];
const QUICK_TAGS_DRIVER = [
  "On time", "Professional", "Careful delivery", "Called ahead",
];

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

export default function ReviewPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar title="Leave a review" back={{ href: "/account" }} />

      <main className="flex-1 px-4 py-6 pb-36">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          <div>
            <h1 className="text-2xl font-bold text-ink">How was your order?</h1>
            <p className="text-ink-500 mt-1">
              Your review helps other buyers and keeps the platform honest.
            </p>
          </div>

          {/* Order summary */}
          <div className="card p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <CheckCircle2 size={18} className="text-success" />
            </div>
            <div>
              <p className="text-xs text-ink-400">{ORDER.id} · {ORDER.delivered}</p>
              <p className="text-sm font-bold text-ink">{ORDER.sand} · {fmt(ORDER.amount)}</p>
            </div>
          </div>

          {/* Seller rating */}
          <div className="card p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-sand-50 rounded-xl flex items-center justify-center">
                <Package size={18} className="text-sand" />
              </div>
              <div>
                <p className="text-xs text-ink-400">Seller</p>
                <p className="text-base font-bold text-ink">{ORDER.seller}</p>
              </div>
            </div>

            <p className="text-sm font-semibold text-ink mb-3">Rate the seller</p>
            <div className="flex gap-3 mb-4">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} className="flex-1 h-12 flex flex-col items-center justify-center rounded-2xl border-2 border-ink-100 hover:border-ochre hover:bg-amber-50 transition-fast group">
                  <Star size={20} className="text-ink-200 group-hover:text-ochre transition-fast" />
                  <span className="text-xs text-ink-300 mt-0.5">{n}</span>
                </button>
              ))}
            </div>

            <p className="text-sm font-semibold text-ink mb-2">What did they do well?</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {QUICK_TAGS_SELLER.map((t) => (
                <button
                  key={t}
                  className="h-8 px-3 rounded-full border border-ink-200 text-sm text-ink-600 hover:border-river hover:bg-river-50 hover:text-river transition-fast"
                >
                  {t}
                </button>
              ))}
            </div>

            <label htmlFor="seller-note" className="input-label">
              Add a note
              <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
            </label>
            <textarea
              id="seller-note"
              rows={2}
              placeholder="e.g. Sand was exactly as described. Will order again."
              className="input h-auto py-3 leading-relaxed resize-none"
            />
          </div>

          {/* Driver rating */}
          <div className="card p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center">
                <Package size={18} className="text-river" />
              </div>
              <div>
                <p className="text-xs text-ink-400">Driver</p>
                <p className="text-base font-bold text-ink">{ORDER.driver}</p>
              </div>
            </div>

            <p className="text-sm font-semibold text-ink mb-3">Rate the driver</p>
            <div className="flex gap-3 mb-4">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} className="flex-1 h-12 flex flex-col items-center justify-center rounded-2xl border-2 border-ink-100 hover:border-ochre hover:bg-amber-50 transition-fast group">
                  <Star size={20} className="text-ink-200 group-hover:text-ochre transition-fast" />
                  <span className="text-xs text-ink-300 mt-0.5">{n}</span>
                </button>
              ))}
            </div>

            <p className="text-sm font-semibold text-ink mb-2">What did they do well?</p>
            <div className="flex flex-wrap gap-2">
              {QUICK_TAGS_DRIVER.map((t) => (
                <button
                  key={t}
                  className="h-8 px-3 rounded-full border border-ink-200 text-sm text-ink-600 hover:border-river hover:bg-river-50 hover:text-river transition-fast"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Overall */}
          <div>
            <label htmlFor="overall" className="input-label">
              Overall comments
              <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
            </label>
            <textarea
              id="overall"
              rows={3}
              placeholder="Anything else you want to say about the experience?"
              className="input h-auto py-3 leading-relaxed resize-none"
            />
          </div>

        </div>
      </main>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto flex gap-3">
          <button className="btn-primary flex-1">
            Submit review
            <ArrowRight size={18} />
          </button>
          <Link href="/account" className="btn-ghost flex-shrink-0 px-5">
            Skip
          </Link>
        </div>
      </div>

    </div>
  );
}
