import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone, Mail, MessageSquare, ChevronRight } from "lucide-react";

export const metadata: Metadata = { title: "Help & support" };

const FAQ = [
  {
    q: "How does payment work?",
    a: "When you place an order, your payment is held securely in escrow by SandLink. It is only released to the seller after you confirm delivery using your 4-digit SMS code.",
  },
  {
    q: "What is the 4-digit delivery code?",
    a: "When your sand arrives, you receive an SMS with a 4-digit code. Give this code to the driver or enter it in the app to confirm delivery and release your payment.",
  },
  {
    q: "What if the wrong sand is delivered?",
    a: "Do not confirm delivery. Use the \"Problem with this order?\" link on your order tracking page to raise a dispute. Your payment remains held until the issue is resolved.",
  },
  {
    q: "How long does delivery take?",
    a: "Deliveries are made the following business day after a seller accepts your order. You choose a morning (08:00–12:00) or afternoon (12:00–17:00) slot.",
  },
  {
    q: "Can I cancel an order?",
    a: "You can cancel before the seller accepts. Once accepted, cancellation may incur a fee. Contact support if you need help cancelling.",
  },
  {
    q: "How do I become a seller or driver?",
    a: "Use the \"Sell sand\" or \"Deliver sand\" links on the home page to apply. You will need to provide business details and verification documents.",
  },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Help &amp; support</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-sm mx-auto space-y-7">

          {/* Contact */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-base font-bold text-ink">Contact us</h2>
            </div>
            {[
              { Icon: Phone,        label: "Call support",    sub: "+234 800 SANDLINK",   href: "tel:+2348007263546" },
              { Icon: Mail,         label: "Email support",   sub: "support@sandlink.ng", href: "mailto:support@sandlink.ng" },
              { Icon: MessageSquare,label: "WhatsApp",        sub: "Chat with us",         href: "https://wa.me/234800" },
            ].map(({ Icon, label, sub, href }) => (
              <a key={label} href={href} className="flex items-center gap-4 px-5 py-4 hover:bg-ink-50 transition-fast border-b last:border-0 border-ink-100">
                <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={15} className="text-river" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink">{label}</p>
                  <p className="text-xs text-ink-400 mt-0.5">{sub}</p>
                </div>
                <ChevronRight size={14} className="text-ink-300" />
              </a>
            ))}
          </div>

          {/* FAQ */}
          <section>
            <h2 className="text-base font-bold text-ink mb-4">Frequently asked questions</h2>
            <div className="space-y-3">
              {FAQ.map((item) => (
                <div key={item.q} className="card p-5">
                  <p className="text-sm font-bold text-ink">{item.q}</p>
                  <p className="text-sm text-ink-500 mt-2 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Legal links */}
          <div className="flex justify-center gap-6 pt-2 pb-4">
            <Link href="/terms" className="text-xs text-ink-400 hover:text-river transition-fast">Terms of service</Link>
            <Link href="/privacy" className="text-xs text-ink-400 hover:text-river transition-fast">Privacy policy</Link>
          </div>

        </div>
      </main>
    </div>
  );
}
