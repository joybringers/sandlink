"use client";

import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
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
    <div className="min-h-screen flex flex-col bg-cream">

      {/* River header */}
      <div className="bg-river pt-14 pb-10">
        <div className="page-wrapper mx-auto text-center">
          <div className="flex justify-center mb-4">
            <Logo variant="light" size="md" />
          </div>
          <h1 className="text-2xl font-bold text-white">Driver sign in</h1>
          <p className="text-river-100 mt-2 text-sm">
            Enter your registered phone number to continue.
          </p>
        </div>
      </div>

      <main className="flex-1 py-8">
        <form onSubmit={handleSubmit} noValidate className="page-wrapper mx-auto space-y-5">

          <div>
            <label htmlFor="phone" className="input-label">Phone number</label>
            <div className="flex items-stretch gap-2">
              <div className="flex items-center px-4 bg-white border border-ink-200 rounded-2xl text-sm font-bold text-ink-600 flex-shrink-0 select-none h-11">
                +234
              </div>
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                placeholder="802 000 0000"
                className="input flex-1"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setError(""); }}
              />
            </div>
            {error && <p className="text-xs text-error mt-2">{error}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Sending code…" : "Get verification code"}
            {!loading && <ArrowRight size={18} className="ml-auto" />}
          </button>

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-ink-50 border border-ink-100">
            <Info size={13} className="text-ink-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-ink-600 leading-relaxed">
              You must be registered as a SandLink driver to sign in.{" "}
              <Link href="/driver/register" className="font-semibold text-river hover:underline">Apply to drive</Link>
            </p>
          </div>

          <div className="text-center space-y-2 pt-2">
            <p className="text-xs text-ink-400">Not a driver?</p>
            <div className="flex items-center justify-center gap-4 text-sm font-semibold">
              <Link href="/sign-in" className="text-river hover:underline">Buy sand</Link>
              <span className="text-ink-300">\u00B7</span>
              <Link href="/seller/sign-in" className="text-river hover:underline">Sell sand</Link>
            </div>
          </div>

        </form>
      </main>

    </div>
  );
}