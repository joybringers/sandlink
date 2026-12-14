"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/ui/Logo";

export default function BuyerSignInPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Enter your 10-digit number after +234");
      return;
    }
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
      router.push(`/sign-in/otp?phone=${encodeURIComponent(digits)}`);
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
          <h1 className="text-2xl font-bold text-white">Sign in to SandLink</h1>
          <p className="text-river-100 mt-1 text-sm">Order and track your sand deliveries</p>
        </div>
      </div>

      <main className="flex-1 py-8">
        <div className="page-wrapper mx-auto space-y-6">

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Phone number */}
            <div>
              <label htmlFor="phone" className="input-label">Your phone number</label>
              <div className="flex items-stretch gap-2">
                <div className="flex items-center px-4 bg-white border border-ink-200 rounded-2xl text-sm font-semibold text-ink flex-shrink-0 select-none h-11">
                  +234
                </div>
                <input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="800 000 0000"
                  className="input flex-1"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); setError(""); }}
                />
              </div>
              {error && <p className="text-xs text-error mt-2">{error}</p>}
              {!error && (
                <p className="text-xs text-ink-400 mt-2">
                  We will send a 4-digit code to verify your number.
                </p>
              )}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? "Sending code…" : "Get verification code"}
              {!loading && <ArrowRight size={18} className="ml-auto" />}
            </button>
          </form>

          {/* Role links */}
          <div className="text-center space-y-3 pt-4 border-t border-ink-100">
            <p className="text-sm text-ink-500">
              Selling sand?{" "}
              <Link href="/seller/sign-in" className="text-river font-semibold hover:underline">
                Seller sign in
              </Link>
            </p>
            <p className="text-sm text-ink-500">
              Delivering sand?{" "}
              <Link href="/driver/sign-in" className="text-river font-semibold hover:underline">
                Driver sign in
              </Link>
            </p>
          </div>

          <p className="text-center text-xs text-ink-400 pb-4">
            New to SandLink? Just enter your number and we will create your account automatically.
          </p>

        </div>
      </main>

    </div>
  );
}