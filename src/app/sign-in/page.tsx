import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-cream">
      {/* Background deco */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(21,72,128,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <Logo size="lg" />
        </div>

        {/* Card */}
        <div className="card p-8">
          <h1 className="text-2xl font-bold text-ink mb-2">Welcome back</h1>
          <p className="text-ink-600 mb-8">
            Enter your phone number. We will send you a code.
          </p>

          <form className="space-y-6">
            {/* Phone field */}
            <div>
              <label htmlFor="phone" className="input-label">
                Your phone number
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
              Send my code
              <ArrowRight size={20} />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-ink-200" />
            <span className="text-sm text-ink-400">or</span>
            <div className="flex-1 h-px bg-ink-200" />
          </div>

          {/* Call option */}
          <div className="bg-sand-50 rounded-2xl p-4 flex items-start gap-3">
            <Phone size={20} className="text-sand mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-base font-semibold text-ink">Cannot use the app?</p>
              <p className="text-sm text-ink-600 mt-0.5">
                Call us and a staff member will place the order for you.
              </p>
              <a href="tel:+234" className="inline-flex items-center gap-1.5 text-sm font-semibold text-river mt-2 hover:underline">
                Call SandLink
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Sign-up link */}
        <p className="text-center text-base text-ink-600 mt-6">
          New to SandLink?{" "}
          <Link href="/sign-up" className="text-river font-semibold hover:underline">
            Create an account
          </Link>
        </p>

        {/* Help */}
        <p className="text-center text-sm text-ink-400 mt-4">
          <Link href="/help" className="hover:text-ink-600 transition-fast">Help &amp; Contact</Link>
          {" · "}
          <Link href="/privacy" className="hover:text-ink-600 transition-fast">Privacy</Link>
        </p>
      </div>
    </div>
  );
}
