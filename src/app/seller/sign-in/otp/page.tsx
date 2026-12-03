"use client";

import Link from "next/link";
import { ArrowLeft, MessageSquare, ArrowRight, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function SellerOtpPage() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const router = useRouter();

  function handleInput(i: number, val: string) {
    const digit = val.replace(/\D/, "").slice(-1);
    const next = [...otp];
    next[i] = digit;
    setOtp(next);
    if (digit && i < 3) inputs.current[i + 1]?.focus();
  }

  function handleKeyDown(i: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !otp[i] && i > 0) {
      inputs.current[i - 1]?.focus();
    }
  }

  function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    router.push("/seller/dashboard");
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/seller/sign-in"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            Back
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col py-10">
        <form onSubmit={handleVerify} className="page-wrapper mx-auto w-full flex flex-col flex-1">

          <div className="w-16 h-16 bg-river-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <MessageSquare size={30} className="text-river" />
          </div>

          <h1 className="text-2xl font-bold text-ink text-center">Enter your code</h1>
          <p className="text-ink-500 text-center mt-2 leading-relaxed">
            We sent a 4-digit code to your registered number.
            It expires in 10 minutes.
          </p>

          <div className="flex justify-center gap-4 mt-10">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => { inputs.current[i] = el; }}
                type="tel"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleInput(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className={`w-16 h-16 text-center text-2xl font-bold rounded-2xl border-2 outline-none transition-fast ${
                  digit ? "border-river bg-white text-ink" : "border-ink-200 bg-white"
                } focus:border-river focus:ring-2 focus:ring-river/20`}
                placeholder="\u2014"
                aria-label={`Digit ${i + 1}`}
              />
            ))}
          </div>

          <button
            type="submit"
            className="btn-primary w-full mt-8"
            disabled={otp.some((d) => !d)}
          >
            Sign in to Seller Portal
            <ArrowRight size={20} className="ml-auto" />
          </button>

          <div className="mt-6 text-center">
            <p className="text-sm text-ink-400 mb-2">Did not receive a code?</p>
            <button type="button" className="flex items-center gap-1.5 text-sm font-semibold text-river hover:underline mx-auto">
              <RotateCcw size={14} />
              Resend code
            </button>
          </div>

          <div className="mt-auto pt-10 text-center">
            <p className="text-sm text-ink-400">
              Wrong number?{" "}
              <Link href="/seller/sign-in" className="text-river font-semibold hover:underline">Change it</Link>
            </p>
          </div>

        </form>
      </main>

    </div>
  );
}