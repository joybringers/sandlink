"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Truck, MapPin, CheckCircle2, ArrowRight } from "lucide-react";

const ORDER = {
  id: "SL-2026-00847",
  sand: "Sharp Sand",
  loads: "1 × 5T",
  seller: "Obinna Sand Supplies",
  driver: "Emmanuel Nworie",
  plate: "BID 342 EF",
};

export default function DeliveryConfirmPage() {
  const [code, setCode] = useState(["", "", "", ""]);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const complete = code.every((d) => d !== "");

  function handleInput(i: number, val: string) {
    const digit = val.replace(/\D/, "").slice(-1);
    const next = [...code];
    next[i] = digit;
    setCode(next);
    if (digit && i < 3) inputs.current[i + 1]?.focus();
  }

  function handleKeyDown(i: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !code[i] && i > 0) {
      inputs.current[i - 1]?.focus();
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href={`/order/track/${ORDER.id}`}
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Track order</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Confirm delivery</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          {/* Driver arrived banner */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-green-50 border border-green-200">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Truck size={18} className="text-success" />
            </div>
            <div>
              <p className="text-sm font-bold text-ink">Your driver is here</p>
              <p className="text-sm text-ink-600 mt-0.5">
                {ORDER.driver} · {ORDER.plate} has arrived with your sand.
              </p>
            </div>
          </div>

          {/* Order summary */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <p className="text-xs text-ink-400 font-semibold uppercase tracking-wide">Order</p>
            </div>
            <div className="divide-y divide-ink-100">
              {[
                { label: "Sand",   value: ORDER.sand },
                { label: "Amount", value: ORDER.loads },
                { label: "Seller", value: ORDER.seller },
              ].map((r) => (
                <div key={r.label} className="px-5 py-3 flex justify-between gap-4">
                  <span className="text-sm text-ink-400">{r.label}</span>
                  <span className="text-sm font-semibold text-ink">{r.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Code instructions */}
          <div>
            <div className="flex items-start gap-3 mb-5">
              <MapPin size={16} className="text-river flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-base font-bold text-ink">Enter your delivery code</p>
                <p className="text-sm text-ink-500 mt-1">
                  We sent a 4-digit code to your phone number. Give it to the driver only after the sand has been offloaded correctly at your site.
                </p>
              </div>
            </div>

            {/* 4-digit input */}
            <div className="flex items-center gap-3 justify-center">
              {code.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { inputs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  placeholder="—"
                  onChange={(e) => handleInput(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className={`w-16 h-16 text-center text-2xl font-black rounded-2xl border-2 outline-none transition-fast
                    ${digit
                      ? "border-river bg-river-50 text-river"
                      : "border-ink-200 bg-white text-ink-300"
                    }
                    focus:border-river focus:ring-0
                  `}
                />
              ))}
            </div>

            <p className="text-xs text-ink-400 text-center mt-4">
              Did not receive the code?{" "}
              <button className="text-river font-semibold hover:underline">Resend SMS</button>
            </p>
          </div>

          {/* Warning */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-ink-600 leading-relaxed">
              Entering the code releases payment to the seller. Only confirm after you are satisfied with the delivery. Once confirmed, the order cannot be disputed.
            </p>
          </div>

        </div>
      </main>

      {/* Confirm button */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto space-y-3">
          <button
            disabled={!complete}
            className={`btn-primary w-full ${!complete ? "opacity-40 cursor-not-allowed" : ""}`}
          >
            <CheckCircle2 size={18} />
            Confirm delivery
            <ArrowRight size={18} className="ml-auto" />
          </button>
          <Link
            href={`/order/dispute`}
            className="w-full h-11 flex items-center justify-center text-sm font-semibold text-danger hover:underline"
          >
            Something is wrong — raise a dispute
          </Link>
        </div>
      </div>

    </div>
  );
}
