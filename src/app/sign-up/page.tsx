import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ArrowRight, User, CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Create account" };

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-cream">
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(21,72,128,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-10">
          <Logo size="lg" />
        </div>

        <div className="card p-8">
          <h1 className="text-2xl font-bold text-ink mb-2">Create your account</h1>
          <p className="text-ink-600 mb-8">
            Enter your phone number. We will send you a code to confirm it is yours.
          </p>

          <form className="space-y-5">
            {/* Name */}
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
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="input-label">
                <span className="flex items-center gap-1.5">
                  <Phone size={14} className="text-ink-400" />
                  Phone number
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-600 font-semibold text-lg select-none">
                  +234
                </span>
                <input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="80X XXX XXXX"
                  className="input pl-16"
                  aria-describedby="phone-hint"
                />
              </div>
              <p id="phone-hint" className="mt-2 text-sm text-ink-400">
                We will send a 6-digit code by SMS. Standard rates apply.
              </p>
            </div>

            <button type="submit" className="btn-primary">
              Create account
              <ArrowRight size={20} />
            </button>
          </form>

          {/* What you get */}
          <div className="mt-8 space-y-2">
            {[
              "Order sand from verified sellers",
              "Safe payment — money held until delivery",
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
          <Link href="/sign-in" className="text-river font-semibold hover:underline">
            Sign in
          </Link>
        </p>

        <p className="text-center text-sm text-ink-400 mt-4">
          <Link href="/help" className="hover:text-ink-600 transition-fast">Help</Link>
          {" · "}
          <Link href="/terms" className="hover:text-ink-600 transition-fast">Terms</Link>
          {" · "}
          <Link href="/privacy" className="hover:text-ink-600 transition-fast">Privacy</Link>
        </p>
      </div>
    </div>
  );
}
