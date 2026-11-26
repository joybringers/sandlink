import type { Metadata } from "next";
import Link from "next/link";
import { Truck, ArrowRight, Info } from "lucide-react";

export const metadata: Metadata = { title: "Driver sign in" };

export default function DriverSignInPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* River header */}
      <div className="bg-river px-4 pt-14 pb-10">
        <div className="page-wrapper max-w-sm mx-auto text-center">
          <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Truck size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Driver sign in</h1>
          <p className="text-river-100 mt-2 text-sm">
            Enter your registered phone number to continue.
          </p>
        </div>
      </div>

      <main className="flex-1 px-4 py-8">
        <div className="page-wrapper max-w-sm mx-auto space-y-5">

          {/* Phone input */}
          <div>
            <label htmlFor="phone" className="input-label">Phone number</label>
            <div className="flex items-stretch gap-2">
              <div className="flex items-center px-4 bg-white border border-ink-200 rounded-2xl text-sm font-bold text-ink-600 flex-shrink-0 select-none h-13">
                +234
              </div>
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                placeholder="802 000 0000"
                className="input flex-1"
              />
            </div>
          </div>

          {/* CTA */}
          <button className="btn-primary w-full">
            Get verification code
            <ArrowRight size={18} className="ml-auto" />
          </button>

          {/* Not registered notice */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-ink-50 border border-ink-100">
            <Info size={13} className="text-ink-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-ink-600 leading-relaxed">
              You must be registered as a SandLink driver to sign in.{" "}
              <Link href="/driver/register" className="font-semibold text-river hover:underline">
                Apply to drive
              </Link>
            </p>
          </div>

          {/* Role links */}
          <div className="text-center space-y-2 pt-2">
            <p className="text-xs text-ink-400">Not a driver?</p>
            <div className="flex items-center justify-center gap-4 text-sm font-semibold">
              <Link href="/sign-in" className="text-river hover:underline">
                Buy sand
              </Link>
              <span className="text-ink-300">·</span>
              <Link href="/seller/sign-in" className="text-river hover:underline">
                Sell sand
              </Link>
            </div>
          </div>

        </div>
      </main>

    </div>
  );
}
