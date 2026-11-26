"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Package, ArrowRight, ArrowLeft, RefreshCw } from "lucide-react";

export default function VerifyPage() {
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

  function handlePaste(e: React.ClipboardEvent) {
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4).split("");
    if (digits.length === 4) {
      setCode(digits);
      inputs.current[3]?.focus();
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* River header */}
      <div className="bg-river px-4 pt-14 pb-10">
        <div className="page-wrapper max-w-sm mx-auto text-center">
          <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Package size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Enter your code</h1>
          <p className="text-river-100 mt-2 text-sm">
            We sent a 4-digit code to<br />
            <span className="text-white font-semibold">+234 802 XXX XXXX</span>
          </p>
        </div>
      </div>

      <main className="flex-1 px-4 py-8">
        <div className="page-wrapper max-w-sm mx-auto space-y-8">

          {/* 4-digit inputs */}
          <div
            className="flex justify-center gap-4"
            onPaste={handlePaste}
          >
            {code.map((d, i) => (
              <input
                key={i}
                ref={(el) => { inputs.current[i] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={d}
                placeholder="—"
                onChange={(e) => handleInput(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className={`w-16 h-16 text-center text-2xl font-black rounded-2xl border-2 outline-none transition-fast bg-white
                  ${d ? "border-river text-river" : "border-ink-200 text-ink-400"}
                  focus:border-river focus:ring-4 focus:ring-river-100`}
              />
            ))}
          </div>

          {/* Verify button */}
          <button
            className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={!complete}
          >
            Verify and sign in
            <ArrowRight size={18} className="ml-auto" />
          </button>

          {/* Resend */}
          <div className="text-center space-y-3">
            <p className="text-sm text-ink-500">
              Didn&apos;t receive it?
            </p>
            <button className="flex items-center gap-1.5 text-sm font-semibold text-river hover:underline mx-auto">
              <RefreshCw size={14} />
              Resend code
            </button>
            <p className="text-xs text-ink-400">
              Codes expire after 10 minutes.
            </p>
          </div>

          {/* Back */}
          <div className="text-center pt-2">
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-river transition-fast"
            >
              <ArrowLeft size={14} />
              Change phone number
            </Link>
          </div>

        </div>
      </main>

    </div>
  );
}
