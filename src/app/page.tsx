import Link from "next/link";
import {
  CheckCircle2, Truck, ShieldCheck, Star, ArrowRight,
  MapPin, Phone, ChevronRight, Building2, Paintbrush2,
  Mountain, Search, CreditCard, Lock, BadgeCheck
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const SAND_TYPES = [
  {
    name: "Sharp Sand",
    igboName: "Aja ike",
    goodFor: "Concrete and blocks",
    Icon: Building2,
    bgColor: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    name: "Plaster Sand",
    igboName: "Aja mgbado",
    goodFor: "Rendering walls",
    Icon: Paintbrush2,
    bgColor: "bg-sand-50",
    iconColor: "text-sand-600",
  },
  {
    name: "Filling Sand",
    igboName: "Aja olu",
    goodFor: "Raising ground levels",
    Icon: Mountain,
    bgColor: "bg-stone-50",
    iconColor: "text-stone-500",
  },
];

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Find your sand",
    body: "Search by type and your LGA. See verified sellers, clear prices, photos of the sand.",
    Icon: Search,
  },
  {
    step: "2",
    title: "Order and pay safely",
    body: "Pay by card, bank transfer or USSD. Your money is held safely until your sand arrives.",
    Icon: CreditCard,
  },
  {
    step: "3",
    title: "Sand delivered to you",
    body: "Track your order through five simple steps. Enter your delivery code when it arrives.",
    Icon: Truck,
  },
  {
    step: "4",
    title: "Confirm and done",
    body: "Confirm delivery and the seller is paid. Something wrong? We decide within 2 days.",
    Icon: CheckCircle2,
  },
];

const TRUST_POINTS = [
  {
    Icon: ShieldCheck,
    title: "Verified sellers",
    body: "Every seller has shown us their ID and their documents. We check each one before they can list.",
  },
  {
    Icon: Lock,
    title: "Safe payment",
    body: "We hold your money until your sand arrives. If the sand does not come, you get a full refund.",
  },
  {
    Icon: MapPin,
    title: "Ebonyi only",
    body: "Built for the 13 LGAs of Ebonyi State. Local sellers, local prices, local delivery.",
  },
  {
    Icon: Phone,
    title: "Call us anytime",
    body: "Cannot use the app? Call us and we will place the order for you in under 5 minutes.",
  },
];

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi", "Ezza North",
  "Ezza South", "Ikwo", "Ishielu", "Ivo", "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {/* NAV */}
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
            <Link
              href="/sign-up"
              className="h-11 px-6 bg-river text-white text-base font-semibold rounded-xl
                         flex items-center gap-2 transition-fast hover:bg-river-800 active:scale-95"
              style={{ boxShadow: "0 2px 4px rgba(21,72,128,0.25)" }}
            >
              Get started
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden pt-16 pb-24 px-4">
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(21,72,128,0.10) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-0 right-0 w-80 h-80 -z-10 opacity-15 pointer-events-none"
          style={{
            background: "radial-gradient(circle, #C8954C 0%, transparent 70%)",
            transform: "translate(40%, -30%)",
          }}
        />

        <div className="page-wrapper text-center">
          <div
            className="inline-flex items-center gap-2 text-river-700 text-sm font-semibold
                        px-4 py-2 rounded-full mb-8 border border-river-100"
            style={{ background: "rgba(21,72,128,0.06)" }}
          >
            <span className="w-2 h-2 rounded-full bg-river-500 animate-pulse-soft" />
            Now live in Ebonyi State
          </div>

          <h1
            className="text-5xl font-bold text-ink leading-tight mb-6"
            style={{ letterSpacing: "-0.02em" }}
          >
            Order building sand
            <br />
            <span className="text-river">the easy way.</span>
          </h1>

          <p className="text-xl text-ink-600 max-w-xl mx-auto mb-10 leading-relaxed">
            Verified sellers. Clear prices. Safe payment.
            Delivered to your site anywhere in Ebonyi State.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-sm mx-auto">
            <Link href="/order" className="btn-primary">
              <Truck size={20} />
              Order sand now
            </Link>
            <Link href="/sell" className="btn-secondary">
              Sell sand with us
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 mt-12 flex-wrap">
            <div className="flex items-center gap-2 text-sm text-ink-600">
              <BadgeCheck size={18} className="text-river" />
              <span className="font-medium">Trusted by builders in Abakaliki</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-ink-600">
              {[1,2,3,4,5].map((i) => (
                <Star key={i} size={14} className="text-ochre fill-ochre" />
              ))}
              <span className="font-bold text-ink ml-1">4.8 / 5</span>
              <span className="text-ink-400">from buyers</span>
            </div>
          </div>
        </div>
      </section>

      {/* SAND TYPES */}
      <section className="px-4 pb-20">
        <div className="page-wrapper">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-ink mb-3">What sand do you need?</h2>
            <p className="text-ink-600">
              Each type has a photo and a plain description so you order the right one.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {SAND_TYPES.map((s) => (
              <Link
                key={s.name}
                href={`/order?type=${s.name.toLowerCase().replace(" ", "-")}`}
                className="card-hover group"
                aria-label={`Order ${s.name}`}
              >
                <div
                  className={`h-44 ${s.bgColor} flex items-center justify-center`}
                  aria-hidden
                >
                  <s.Icon size={56} className={`${s.iconColor} opacity-70`} />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-ink">{s.name}</h3>
                      <p className="text-sm text-ink-400 italic mt-0.5">{s.igboName}</p>
                    </div>
                    <ChevronRight
                      size={20}
                      className="text-ink-300 group-hover:text-river transition-fast mt-1"
                    />
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-success flex-shrink-0" />
                    <span className="text-base text-ink-600">Good for: {s.goodFor}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        className="px-4 py-20"
        style={{ background: "linear-gradient(135deg, #154880, #0D3362)" }}
      >
        <div className="page-wrapper">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">How it works</h2>
            <p className="text-river-200">From search to delivery in four simple steps.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_IT_WORKS.map((h) => (
              <div
                key={h.step}
                className="rounded-3xl p-6 border border-river-600/30"
                style={{ background: "rgba(255,255,255,0.08)" }}
              >
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(255,255,255,0.12)" }}
                >
                  <h.Icon size={22} className="text-white" />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-ink"
                    style={{ background: "#C8954C" }}
                  >
                    {h.step}
                  </span>
                  <h3 className="text-lg font-bold text-white">{h.title}</h3>
                </div>
                <p className="text-river-200 text-base leading-relaxed">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="px-4 py-20">
        <div className="page-wrapper">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-ink mb-3">Built for trust</h2>
            <p className="text-ink-600 max-w-md mx-auto">
              Sand buying in Ebonyi should be safe, simple and fair. Here is how we protect you.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TRUST_POINTS.map((t) => (
              <div key={t.title} className="card p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-river-50 flex items-center justify-center flex-shrink-0">
                  <t.Icon size={24} className="text-river" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ink mb-1">{t.title}</h3>
                  <p className="text-base text-ink-600 leading-relaxed">{t.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LGAs */}
      <section className="px-4 py-16" style={{ background: "#FDF8F3" }}>
        <div className="page-wrapper">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-ink mb-2">We deliver across all 13 LGAs</h2>
            <p className="text-ink-600">Every local government area in Ebonyi State, from Abakaliki to Onicha.</p>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {LGAS.map((lga) => (
              <span
                key={lga}
                className="px-4 py-2 bg-white text-ink rounded-full text-sm font-medium border border-ink-200/60"
              >
                {lga}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SELLERS CTA */}
      <section className="px-4 py-20">
        <div className="page-wrapper">
          <div
            className="rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #FBF6EC 0%, #F8EDE0 100%)",
              boxShadow: "0 0 0 1px rgba(200,149,76,0.2)",
            }}
          >
            <div className="w-16 h-16 rounded-2xl bg-sand-100 flex items-center justify-center mx-auto mb-6">
              <Truck size={32} className="text-sand-600" />
            </div>
            <h2 className="text-3xl font-bold text-ink mb-4">Are you a sand seller in Ebonyi?</h2>
            <p className="text-ink-600 text-lg mb-8 max-w-md mx-auto leading-relaxed">
              List your sand, receive verified orders, and get paid safely after delivery.
              No smartphone required for buyers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-sm mx-auto">
              <Link href="/sell" className="btn-primary">
                Start selling
                <ArrowRight size={18} />
              </Link>
              <Link href="/help" className="btn-secondary">
                <Phone size={18} />
                Call us first
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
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
                  <li><Link href="/help" className="hover:text-white transition-fast">Help &amp; call us</Link></li>
                </ul>
              </div>
              <div>
                <p className="text-white font-semibold mb-3">Sellers</p>
                <ul className="space-y-2 text-ink-400">
                  <li><Link href="/sell" className="hover:text-white transition-fast">Sell with us</Link></li>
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
