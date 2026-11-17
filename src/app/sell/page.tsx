import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, CheckCircle2, Truck, TrendingUp, Shield,
  Clock, Phone, ChevronRight
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Sell sand with SandLink" };

const BENEFITS = [
  {
    Icon: TrendingUp,
    title: "Reach more buyers",
    body: "List your sand and reach buyers across all 13 Ebonyi LGAs without leaving your quarry.",
  },
  {
    Icon: Shield,
    title: "Get paid safely",
    body: "We hold buyer payment before you load. When you deliver and the buyer confirms, we pay you directly.",
  },
  {
    Icon: Clock,
    title: "No smartphone required for buyers",
    body: "Buyers who cannot use the app call us. We place the order for them. You still get the same process.",
  },
  {
    Icon: Truck,
    title: "You control your schedule",
    body: "Set your available days, delivery hours and which LGAs you serve. Accept or decline each order.",
  },
];

const STEPS = [
  { step: "1", title: "Register", body: "Fill in your details, upload your ID and business documents. Takes about 10 minutes." },
  { step: "2", title: "We verify you", body: "Our team checks your documents within 1 working day. We call you if we need anything else." },
  { step: "3", title: "List your sand", body: "Add your sand types, prices and delivery areas. Your listing goes live immediately after verification." },
  { step: "4", title: "Start receiving orders", body: "Buyers find you, pay safely, and you get a notification. Accept orders and arrange delivery." },
];

const WHAT_YOU_NEED = [
  "Valid government-issued ID (NIN card, voter's card, international passport or driver's licence)",
  "Business registration documents (if you have them) or a utility bill for your business address",
  "A phone number that can receive SMS",
];

export default function SellPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Nav */}
      <nav
        className="sticky top-0 z-50 border-b border-ink-200/30"
        style={{ background: "rgba(251,246,236,0.92)", backdropFilter: "blur(12px)" }}
      >
        <div className="page-wrapper flex items-center justify-between h-16">
          <Logo size="md" />
          <div className="flex items-center gap-2">
            <Link href="/sign-in" className="btn-ghost text-sm px-4 h-10">
              Sign in
            </Link>
            <Link href="/seller/sign-up" className="h-11 px-6 bg-river text-white text-base font-semibold rounded-xl
                       flex items-center gap-2 transition-fast hover:bg-river-800 active:scale-95"
              style={{ boxShadow: "0 2px 4px rgba(21,72,128,0.25)" }}
            >
              Register as seller
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden pt-16 pb-24 px-4">
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(200,149,76,0.10) 0%, transparent 70%)",
          }}
        />
        <div className="page-wrapper text-center">
          <div
            className="inline-flex items-center gap-2 text-sand text-sm font-semibold
                        px-4 py-2 rounded-full mb-8 border border-sand/30"
            style={{ background: "rgba(200,149,76,0.08)" }}
          >
            <span className="w-2 h-2 rounded-full bg-sand animate-pulse-soft" />
            For sand sellers in Ebonyi State
          </div>

          <h1
            className="text-5xl font-bold text-ink leading-tight mb-6"
            style={{ letterSpacing: "-0.02em" }}
          >
            Sell more sand.
            <br />
            <span className="text-river">Get paid safely.</span>
          </h1>

          <p className="text-xl text-ink-600 max-w-xl mx-auto mb-10 leading-relaxed">
            List your sand on SandLink. Receive verified orders from buyers across all 13 Ebonyi LGAs.
            Your money is guaranteed before you load.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-sm mx-auto">
            <Link href="/seller/sign-up" className="btn-primary">
              Register as seller
              <ArrowRight size={20} />
            </Link>
            <Link href="/help" className="btn-secondary">
              <Phone size={18} />
              Call us first
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-4 pb-20">
        <div className="page-wrapper">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-ink mb-3">Why sell with SandLink?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {BENEFITS.map((b) => (
              <div key={b.title} className="card p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-river-50 flex items-center justify-center flex-shrink-0">
                  <b.Icon size={24} className="text-river" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ink mb-1">{b.title}</h3>
                  <p className="text-base text-ink-600 leading-relaxed">{b.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commission */}
      <section className="px-4 py-20" style={{ background: "linear-gradient(135deg, #154880, #0D3362)" }}>
        <div className="page-wrapper text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Our fee: 6%</h2>
          <p className="text-river-200 text-xl mb-8 max-w-lg mx-auto leading-relaxed">
            We take 6% of each order as a platform fee. Everything else goes to you.
            No monthly fees. No listing fees. Pay only when you sell.
          </p>
          <div className="inline-flex items-start gap-6 bg-white/10 rounded-3xl p-8 text-left">
            {[
              { label: "Buyer pays", value: "₦21,000" },
              { label: "Platform fee (6%)", value: "₦1,260" },
              { label: "You receive", value: "₦19,740" },
            ].map((r, i) => (
              <div key={r.label} className={i === 2 ? "" : "opacity-80"}>
                <p className="text-sm text-river-300">{r.label}</p>
                <p className={`text-2xl font-bold mt-1 ${i === 2 ? "text-white" : "text-river-200"}`}>
                  {r.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to register */}
      <section className="px-4 py-20">
        <div className="page-wrapper">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-ink mb-3">How to register</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((s) => (
              <div key={s.step} className="card p-6">
                <span
                  className="w-10 h-10 rounded-2xl flex items-center justify-center text-base font-bold text-white mb-4"
                  style={{ background: "#C8954C" }}
                >
                  {s.step}
                </span>
                <h3 className="text-lg font-bold text-ink mb-2">{s.title}</h3>
                <p className="text-base text-ink-600 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you need */}
      <section className="px-4 pb-20" style={{ background: "#FDF8F3" }}>
        <div className="page-wrapper py-16">
          <div className="max-w-lg mx-auto">
            <h2 className="text-2xl font-bold text-ink mb-6">What you will need</h2>
            <div className="space-y-3">
              {WHAT_YOU_NEED.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-river flex-shrink-0 mt-0.5" />
                  <p className="text-base text-ink-600 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 bg-amber-50 rounded-2xl border border-amber-200">
              <p className="text-sm text-amber-800">
                <span className="font-semibold">No business registration?</span>{" "}
                That is fine. Individual sellers can register with just an ID and a utility bill.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="page-wrapper text-center">
          <h2 className="text-3xl font-bold text-ink mb-4">Ready to start?</h2>
          <p className="text-ink-600 text-lg mb-8 max-w-md mx-auto">
            Registration takes about 10 minutes. We verify you within 1 working day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-sm mx-auto">
            <Link href="/seller/sign-up" className="btn-primary">
              Register now
              <ArrowRight size={20} />
            </Link>
            <Link href="/help" className="btn-secondary">
              <Phone size={18} />
              Speak to us first
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-12" style={{ background: "#1C1917" }}>
        <div className="page-wrapper">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
            <div>
              <Logo size="md" variant="light" className="mb-4" />
              <p className="text-ink-400 text-sm max-w-xs">
                Sand marketplace for Ebonyi State.
                <br />
                Built by ELMORIL LTD.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <p className="text-white font-semibold mb-3">Buyers</p>
                <ul className="space-y-2 text-ink-400">
                  <li><Link href="/order" className="hover:text-white transition-fast">Order sand</Link></li>
                  <li><Link href="/sign-up" className="hover:text-white transition-fast">Create account</Link></li>
                </ul>
              </div>
              <div>
                <p className="text-white font-semibold mb-3">Sellers</p>
                <ul className="space-y-2 text-ink-400">
                  <li><Link href="/seller/sign-up" className="hover:text-white transition-fast">Register</Link></li>
                  <li><Link href="/terms" className="hover:text-white transition-fast">Terms</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-ink-600 flex flex-col sm:flex-row gap-4 justify-between items-center text-xs text-ink-400">
            <p>2026 ELMORIL LTD &middot; Abakaliki, Ebonyi State</p>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-white transition-fast">Privacy</Link>
              <Link href="/terms" className="hover:text-white transition-fast">Terms</Link>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
