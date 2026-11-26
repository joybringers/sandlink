import type { Metadata } from "next";
import Link from "next/link";
import { Package, ArrowRight } from "lucide-react";

export const metadata: Metadata = { title: "Sign in — SandLink" };

export default function BuyerSignInPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* River header */}
      <div className="bg-river px-4 pt-14 pb-10">
        <div className="page-wrapper max-w-sm mx-auto text-center">
          <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Package size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Sign in to SandLink</h1>
          <p className="text-river-100 mt-1 text-sm">Order and track your sand deliveries</p>
        </div>
      </div>

      <main className="flex-1 px-4 py-8">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          {/* Phone number */}
          <div>
            <label htmlFor="phone" className="input-label">Your phone number</label>
            <div className="flex items-stretch gap-2">
              <div className="flex items-center gap-1.5 h-13 px-4 bg-white border border-ink-200 rounded-2xl text-sm font-semibold text-ink flex-shrink-0 select-none">
                +234
              </div>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                placeholder="800 000 0000"
                className="input flex-1"
                autoComplete="tel"
              />
            </div>
            <p className="text-xs text-ink-400 mt-2">
              We will send a 4-digit code to verify your number.
            </p>
          </div>

          <button className="btn-primary w-full">
            Get verification code
            <ArrowRight size={18} className="ml-auto" />
          </button>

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

          {/* New user note */}
          <p className="text-center text-xs text-ink-400 pb-4">
            New to SandLink? Just enter your number and we will create your account automatically.
          </p>

        </div>
      </main>

    </div>
  );
}
