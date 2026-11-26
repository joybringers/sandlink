"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Star, ArrowRight, CheckCircle2 } from "lucide-react";

export default function LeaveReviewPage() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const orderId = "SL-2026-00831";
  const sellerName = "Obinna Sand Supplies";
  const sand = "Plaster Sand · 2×5T";

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4">
        <div className="page-wrapper max-w-sm mx-auto text-center space-y-5">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={36} className="text-success" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Thank you for your review</h2>
            <p className="text-sm text-ink-500 mt-2">Your feedback helps other buyers find great sand suppliers.</p>
          </div>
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
            href="/orders"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">My orders</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Leave a review</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper max-w-sm mx-auto space-y-7">

          {/* Order summary */}
          <div className="card p-5">
            <p className="text-xs text-ink-400 mb-1">Your order</p>
            <p className="text-sm font-bold text-ink">{orderId}</p>
            <p className="text-sm text-ink-500 mt-0.5">{sand}</p>
            <p className="text-sm font-semibold text-river mt-1">{sellerName}</p>
          </div>

          {/* Star rating */}
          <section className="text-center">
            <h2 className="text-base font-bold text-ink mb-1">How was your experience?</h2>
            <p className="text-sm text-ink-500 mb-5">Rate your overall experience with this seller.</p>
            <div className="flex items-center justify-center gap-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onMouseEnter={() => setHover(n)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRating(n)}
                  className="transition-fast"
                  aria-label={`${n} star${n > 1 ? "s" : ""}`}
                >
                  <Star
                    size={36}
                    className={`transition-fast ${
                      n <= (hover || rating)
                        ? "text-ochre fill-ochre"
                        : "text-ink-200"
                    }`}
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-sm font-semibold text-ink mt-3">
                {["", "Poor", "Fair", "Good", "Very good", "Excellent"][rating]}
              </p>
            )}
          </section>

          {/* Category ratings */}
          {rating > 0 && (
            <section className="space-y-4">
              {[
                { label: "Sand quality",    name: "quality" },
                { label: "Delivery speed",  name: "speed" },
                { label: "Communication",   name: "comms" },
              ].map((c) => (
                <div key={c.name}>
                  <p className="text-sm font-semibold text-ink mb-2">{c.label}</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        className="flex-1 h-9 rounded-xl border border-ink-200 text-xs font-semibold text-ink-600 hover:border-river hover:text-river hover:bg-river-50 transition-fast"
                        aria-label={`${n}`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Comment */}
          {rating > 0 && (
            <section>
              <label htmlFor="comment" className="input-label">
                Your comments
                <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
              </label>
              <textarea
                id="comment"
                rows={4}
                placeholder="Tell other buyers about your experience with this seller&hellip;"
                className="input h-auto py-3 leading-relaxed resize-none"
              />
            </section>
          )}

        </div>
      </main>

      {/* Sticky submit */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto">
          <button
            className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={rating === 0}
            onClick={() => rating > 0 && setSubmitted(true)}
          >
            Submit review
            <ArrowRight size={18} className="ml-auto" />
          </button>
        </div>
      </div>

    </div>
  );
}
