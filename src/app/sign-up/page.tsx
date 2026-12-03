"use client";

import Link from "next/link";
import { Phone, ArrowRight, User, CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) { setError("Enter your name"); return; }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) { setError("Enter your 10-digit number after +234"); return; }
    setError("");
    router.push(`/sign-in/otp?phone=${encodeURIComponent(digits)}&name=${encodeURIComponent(name.trim())}`);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-12 bg-cream">
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(21,72,128,0.08) 0%, transparent 70%)" }}
      />

      <div className="page-wrapper w-full max-w-sm">
        <div className="flex justify-center mb-10">
          <Logo size="lg" />
        </div>

        <div className="card p-8">
          <h1 className="text-2xl font-bold text-ink mb-2">Create your account</h1>
          <p className="text-ink-600 mb-8">
            Enter your phone number. We will send you a code to confirm it is yours.
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="name" className="input-label">
                <span className="flex items-center gap-1.5">
                  <User size={14} className="text-ink-400" />
                  Your name
                </span>
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="e.g. Chukwuemeka Eze"
                className="input"
                value={name}
                onChange={(e) => { setName(e.target.value); setError(""); }}
              />
            </div>

            <div>
              <label htmlFor="phone" className="input-label">
                <span className="flex items-center gap-1.5">
                  <Phone size={14} className="text-ink-400" />
                  Phone number
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-600 font-semibold text-sm select-none">
                  +234
                </span>
                <input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="800 000 0000"
                  className="input pl-14"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); setError(""); }}
                />
              </div>
              {error ? (
                <p className="mt-2 text-sm text-error">{error}</p>
              ) : (
                <p className="mt-2 text-sm text-ink-400">We will send a 4-digit code by SMS.</p>
              )}
            </div>

            <button type="submit" className="btn-primary w-full">
              Create account
              <ArrowRight size={20} className="ml-auto" />
            </button>
          </form>

          <div className="mt-8 space-y-2">
            {[
              "Order sand from verified sellers",
              "Safe payment \u2014 money held until delivery",
              "Track your order step by step",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-ink-600">
                <CheckCircle2 size={16} className="text-river flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-base text-ink-600 mt-6">
          Already have an account?{" "}
          <Link href="/sign-in" className="text-river font-semibold hover:underline">Sign in</Link>
        </p>

        <p className="text-center text-sm text-ink-400 mt-4">
          <Link href="/help" className="hover:text-ink-600 transition-fast">Help</Link>
          {" \u00B7 "}
          <Link href="/terms" className="hover:text-ink-600 transition-fast">Terms</Link>
          {" \u00B7 "}
          <Link href="/privacy" className="hover:text-ink-600 transition-fast">Privacy</Link>
        </p>
      </div>
    </div>
  );
}