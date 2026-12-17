"use client";

import Link from "next/link";
import { ArrowRight, Loader2, Info } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DriverSignInPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) { setError("Enter your 10-digit number after +234"); return; }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: digits }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Failed to send code"); return; }
      router.push(`/driver/sign-in/otp?phone=${encodeURIComponent(digits)}`);
    } catch {
      setError("Network error. Check your connection.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      style={{ background: "linear-gradient(135deg, #EEF4FB 0%, #FBF6EC 100%)" }}>

      <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg shadow-ink/5 border border-ink-100 overflow-hidden">

        <div className="bg-river px-8 pt-10 pb-8 text-center">
          <div className="flex justify-center mb-5">
            <Logo variant="light" size="md" />
          </div>
          <h1 className="text-xl font-bold text-white leading-tight">Driver sign in</h1>
          <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.7)" }}>
            Enter your registered phone number to continue.
          </p>
        </div>

        <div className="px-8 py-8 space-y-5">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">

            <div className="space-y-1.5">
              <label htmlFor="phone" className="block text-xs font-semibold text-ink-500 uppercase tracking-wider">
                Phone number
              </label>
              <div className="flex items-stretch rounded-2xl border-2 border-ink-200 overflow-hidden focus-within:border-river transition-colors bg-white">
                <span className="flex items-center px-4 text-sm font-bold text-ink bg-ink-50 border-r border-ink-200 select-none flex-shrink-0">
                  +234
                </span>
                <input
                  id="phone"
                  type="tel"
                  inputMode="numeric"
                  placeholder="802 000 0000"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); setError(""); }}
                  className="flex-1 px-4 py-3 text-sm text-ink placeholder:text-ink-300 outline-none bg-white"
                />
              </div>
              {error && <p className="text-xs text-error font-medium">{error}</p>}
            </div>

            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-ink-50 border border-ink-100">
              <Info size={13} className="text-ink-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-ink-600 leading-relaxed">
                You must be a registered SandLink driver to sign in.{" "}
                <Link href="/driver/register" className="text-river font-semibold hover:underline">
                  Apply to drive
                </Link>
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl text-sm font-bold text-white transition-all disabled:opacity-60"
              style={{ background: loading ? "#2a6fad" : "var(--color-river)" }}
            >
              {loading ? (
                <><Loader2 size={16} className="animate-spin" /> Sending code&hellip;</>
              ) : (
                <>Get verification code <ArrowRight size={16} /></>
              )}
            </button>
          </form>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-ink-100" />
            <span className="text-xs text-ink-300 font-medium">not a driver?</span>
            <div className="flex-1 h-px bg-ink-100" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link href="/sign-in"
              className="flex items-center justify-center py-2.5 px-4 rounded-2xl border-2 border-ink-200 text-xs font-semibold text-ink-500 hover:border-river hover:text-river transition-all text-center">
              Buy sand
            </Link>
            <Link href="/seller/sign-in"
              className="flex items-center justify-center py-2.5 px-4 rounded-2xl border-2 border-ink-200 text-xs font-semibold text-ink-500 hover:border-river hover:text-river transition-all text-center">
              Sell sand
            </Link>
          </div>
        </div>

      </div>

      <Link href="/" className="mt-6 text-xs text-ink-400 hover:text-river transition-colors">
        Back to marketplace
      </Link>
    </div>
  );
}
