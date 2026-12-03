import type { Metadata } from "next";
import Link from "next/link";
import {
  Search, Shield, Wallet, Star, ChevronRight,
  Mountain, Building2, Paintbrush2, Package,
  ArrowRight, CheckCircle2, Phone, Truck
} from "lucide-react";
import BuyerNav from "@/components/BuyerNav";

export const metadata: Metadata = {
  title: "SandLink — Order sand in Ebonyi State",
};

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const FEATURED = [
  {
    id: "obinna-sand",
    name: "Obinna Sand Supplies",
    lgas: ["Abakaliki", "Ebonyi", "Izzi"],
    rating: 4.8,
    reviews: 61,
    sand: "Sharp Sand",
    Icon: Mountain,
    price5t: 21000,
  },
  {
    id: "mama-chioma",
    name: "Mama Chioma Sand",
    lgas: ["Ebonyi", "Ezza North"],
    rating: 4.6,
    reviews: 38,
    sand: "Sharp Sand",
    Icon: Mountain,
    price5t: 20000,
  },
  {
    id: "nwosu-materials",
    name: "Nwosu Building Materials",
    lgas: ["Izzi", "Ikwo"],
    rating: 4.5,
    reviews: 24,
    sand: "Plaster Sand",
    Icon: Building2,
    price5t: 18000,
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={12}
          className={n <= Math.round(rating) ? "text-ochre fill-ochre" : "text-ink-200"}
        />
      ))}
    </span>
  );
}

export default function BuyerHomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* River hero */}
      <header className="bg-river px-4 pt-12 pb-10">
        <div className="page-wrapper max-w-lg mx-auto">

          {/* Wordmark */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <Package size={16} className="text-river" />
            </div>
            <span className="text-white text-lg font-black tracking-tight">SandLink</span>
            <Link href="/sign-in" className="ml-auto text-river-100 text-sm font-semibold hover:text-white transition-fast">Sign in</Link>
          </div>

          <h1 className="text-white text-3xl font-black leading-tight">
            Order sand,<br />delivered to your site.
          </h1>
          <p className="text-river-100 mt-3 text-base leading-relaxed">
            Verified sellers across Ebonyi State. Payment held in escrow until your sand arrives.
          </p>

          <Link
            href="/order"
            className="mt-7 flex items-center justify-center gap-3 h-14 bg-sand text-white font-bold rounded-2xl text-base hover:bg-ochre transition-fast"
          >
            <Search size={20} />
            Find sand near you
            <ArrowRight size={18} className="ml-auto" />
          </Link>

          {/* Trust strip */}
          <div className="mt-6 flex gap-3 overflow-x-auto pb-1">
            {[
              { Icon: Shield,       label: "Escrow protection" },
              { Icon: CheckCircle2, label: "Verified sellers" },
              { Icon: Phone,        label: "SMS tracking" },
            ].map((t) => (
              <div key={t.label} className="flex items-center gap-1.5 flex-shrink-0">
                <t.Icon size={14} className="text-river-200" />
                <span className="text-river-100 text-xs font-semibold">{t.label}</span>
              </div>
            ))}
          </div>

        </div>
      </header>

      <main className="flex-1 px-4 py-8 space-y-10">
        <div className="page-wrapper max-w-lg mx-auto space-y-10">

          {/* How it works */}
          <section>
            <h2 className="text-lg font-black text-ink mb-5">How it works</h2>
            <div className="space-y-4">
              {[
                {
                  step: "1",
                  title: "Choose your sand",
                  body: "Browse verified sellers near your LGA. Compare prices for Sharp, Plaster, or Filling sand.",
                  Icon: Search,
                },
                {
                  step: "2",
                  title: "Pay securely",
                  body: "Your money is held in escrow. It is only released to the seller after you confirm delivery.",
                  Icon: Wallet,
                },
                {
                  step: "3",
                  title: "Confirm arrival",
                  body: "When your sand arrives, enter the 4-digit SMS code. Payment is released and delivery is complete.",
                  Icon: CheckCircle2,
                },
              ].map((s) => (
                <div key={s.step} className="card p-5 flex items-start gap-4">
                  <div className="w-10 h-10 bg-river rounded-xl flex items-center justify-center flex-shrink-0">
                    <s.Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-river uppercase tracking-wider mb-0.5">Step {s.step}</p>
                    <p className="text-sm font-bold text-ink">{s.title}</p>
                    <p className="text-sm text-ink-500 mt-1 leading-relaxed">{s.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Featured sellers */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-ink">Top sellers</h2>
              <Link href="/order" className="flex items-center gap-1 text-sm font-semibold text-river hover:underline">
                All sellers <ChevronRight size={14} />
              </Link>
            </div>
            <div className="space-y-3">
              {FEATURED.map((s) => (
                <Link
                  key={s.id}
                  href={`/seller/${s.id}`}
                  className="card-hover block p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <s.Icon size={18} className="text-river" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-ink truncate">{s.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <Stars rating={s.rating} />
                        <span className="text-xs font-bold text-ink">{s.rating}</span>
                        <span className="text-xs text-ink-400">({s.reviews})</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {s.lgas.map((l) => (
                          <span key={l} className="badge-blue">{l}</span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs text-ink-400">{s.sand} from</p>
                      <p className="text-base font-black text-river">{fmt(s.price5t)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Seller / driver CTA */}
          <section className="grid grid-cols-2 gap-3">
            <Link
              href="/seller/sign-in"
              className="card p-5 flex flex-col gap-3 hover:border-river hover:border transition-fast"
            >
              <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center">
                <Package size={18} className="text-river" />
              </div>
              <div>
                <p className="text-sm font-bold text-ink">Sell sand</p>
                <p className="text-xs text-ink-400 mt-0.5 leading-relaxed">Join as a verified seller and reach buyers across Ebonyi.</p>
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-river">
                Register <ArrowRight size={12} />
              </span>
            </Link>
            <Link
              href="/driver/sign-in"
              className="card p-5 flex flex-col gap-3 hover:border-river hover:border transition-fast"
            >
              <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center">
                <Truck size={18} className="text-river" />
              </div>
              <div>
                <p className="text-sm font-bold text-ink">Drive for us</p>
                <p className="text-xs text-ink-400 mt-0.5 leading-relaxed">Earn money delivering sand across Ebonyi State.</p>
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-river">
                Apply <ArrowRight size={12} />
              </span>
            </Link>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-ink-100 px-4 py-6 pb-24 text-center">
        <p className="text-xs text-ink-400">
          &copy; 2026 ELMORIL LTD. All rights reserved.
        </p>
        <div className="flex justify-center gap-5 mt-3">
          {["Terms", "Privacy", "Support"].map((l) => (
            <Link key={l} href={`/${l.toLowerCase()}`} className="text-xs text-ink-400 hover:text-river transition-fast">
              {l}
            </Link>
          ))}
        </div>
      </footer>

      <BuyerNav active="home" />

    </div>
  );
}
