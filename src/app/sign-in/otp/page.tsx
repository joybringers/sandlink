"use client";

export const dynamic = "force-dynamic";


import Link from "next/link";
import { ArrowLeft, MessageSquare, ArrowRight, RotateCcw } from "lucide-react";
import { useRef, useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Logo } from "@/components/ui/Logo";

function OtpForm() {
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const router = useRouter();
  const searchParams = useSearchParams();
  const phone = searchParams.get("phone") ?? "";

  const displayPhone = phone
    ? `+234 ${phone.slice(0, 3)} XXX XXXX`
    : "+234 XXX XXX XXXX";

  const filled = digits.every((d) => d !== "");

  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  function update(i: number, digit: string) {
    setError("");
    const next = [...digits];
    next[i] = digit;
    setDigits(next);
    if (digit && i < 3) inputs.current[i + 1]?.focus();
  }

  function handleChange(i: number, e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/\D/g, "");
    // Take the last character so overtyping works even when input already has a digit
    const digit = raw.slice(-1);
    update(i, digit);
  }

  function handleKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (digits[i]) {
        update(i, "");
      } else if (i > 0) {
        const next = [...digits];
        next[i - 1] = "";
        setDigits(next);
        inputs.current[i - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && i > 0) {
      inputs.current[i - 1]?.focus();
    } else if (e.key === "ArrowRight" && i < 3) {
      inputs.current[i + 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (!pasted) return;
    const next = ["", "", "", ""];
    for (let j = 0; j < pasted.length; j++) next[j] = pasted[j];
    setDigits(next);
    const focusIdx = Math.min(pasted.length, 3);
    inputs.current[focusIdx]?.focus();
  }

  async function handleVerify() {
    if (!filled || loading) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, code: digits.join(""), role: "BUYER" }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Verification failed"); return; }
      router.push("/");
    } catch {
      setError("Network error. Check your connection.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/sign-in"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            Back
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col px-4 py-10">
        <div className="page-wrapper mx-auto w-full flex flex-col flex-1">

          <div className="flex justify-center mb-8">
            <Logo variant="mark" size="md" />
          </div>

          <div className="w-16 h-16 bg-river-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <MessageSquare size={30} className="text-river" />
          </div>

          <h1 className="text-2xl font-bold text-ink text-center">Enter your code</h1>
          <p className="text-ink-500 text-center mt-2 leading-relaxed">
            We sent a 4-digit code to{" "}
            <span className="font-semibold text-ink">{displayPhone}</span>.
            It expires in 10 minutes.
          </p>

          {/* OTP inputs */}
          <div className="flex justify-center gap-4 mt-10" onPaste={handlePaste}>
            {digits.map((digit, i) => (
              <input
                key={i}
                ref={(el) => { inputs.current[i] = el; }}
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={2}
                value={digit}
                onChange={(e) => handleChange(i, e)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onFocus={(e) => e.target.select()}
                className={[
                  "w-16 h-16 text-center text-2xl font-bold rounded-2xl border-2 outline-none transition-fast select-none",
                  digit
                    ? "border-river bg-white text-ink"
                    : "border-ink-200 bg-white text-ink-300",
                  "focus:border-river focus:ring-2 focus:ring-river/20",
                ].join(" ")}
                aria-label={`Digit ${i + 1} of 4`}
              />
            ))}
          </div>

          {error && (
            <p className="text-sm text-center text-error mt-4">{error}</p>
          )}

          <p className="text-xs text-center text-ink-400 mt-3">
            {filled ? "Ready to verify" : `Enter all 4 digits to continue`}
          </p>

          {/* Submit */}
          <button
            onClick={handleVerify}
            disabled={!filled || loading}
            className="btn-primary w-full mt-6"
          >
            {loading ? "Verifyingâ€¦" : "Verify"}
            {!loading && <ArrowRight size={20} />}
          </button>

          {/* Resend */}
          <div className="mt-6 text-center">
            <p className="text-sm text-ink-400 mb-2">Did not receive a code?</p>
            <button className="flex items-center gap-1.5 text-sm font-semibold text-river hover:underline mx-auto">
              <RotateCcw size={14} />
              Resend code
            </button>
          </div>

          <div className="mt-auto pt-10 text-center">
            <p className="text-sm text-ink-400">
              Wrong number?{" "}
              <Link href="/sign-in" className="text-river font-semibold hover:underline">
                Change it
              </Link>
            </p>
          </div>

        </div>
      </main>

    </div>
  );
}

export default function OtpPage() {
  return (
    <Suspense>
      <OtpForm />
    </Suspense>
  );
}
