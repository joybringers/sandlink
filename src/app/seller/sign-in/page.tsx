import type { Metadata } from "next";
import Link from "next/link";
import { Package, ArrowRight, Info } from "lucide-react";

export const metadata: Metadata = { title: "Seller sign in" };

export default function SellerSignInPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* River header */}
      <div className="bg-river px-4 pt-14 pb-8">
        <div className="page-wrapper max-w-sm mx-auto text-center">
          <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Package size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Seller sign in</h1>
          <p className="text-river-100 mt-1 text-sm">SandLink Seller Portal</p>
        </div>
      </div>

      <main className="flex-1 px-4 py-8">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          {/* Phone input */}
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
              />
            </div>
            <p className="text-xs text-ink-400 mt-2">
              We will send a 4-digit verification code by SMS.
            </p>
          </div>

          {/* Info */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
            <Info size={14} className="text-river flex-shrink-0 mt-0.5" />
            <p className="text-xs text-ink-600 leading-relaxed">
              You must be a registered and verified SandLink seller to sign in. To apply as a new seller,{" "}
              <Link href="/seller/register" className="text-river font-semibold hover:underline">
                register here
              </Link>.
            </p>
          </div>

          {/* Submit */}
          <button className="btn-primary w-full">
            Get verification code
            <ArrowRight size={18} className="ml-auto" />
          </button>

          {/* Buyer / driver links */}
          <div className="text-center space-y-3 pt-4">
            <p className="text-sm text-ink-500">
              Ordering sand?{" "}
              <Link href="/sign-in" className="text-river font-semibold hover:underline">
                Buyer sign in
              </Link>
            </p>
            <p className="text-sm text-ink-500">
              Delivering sand?{" "}
              <Link href="/driver/sign-in" className="text-river font-semibold hover:underline">
                Driver sign in
              </Link>
            </p>
          </div>

        </div>
      </main>

    </div>
  );
}
