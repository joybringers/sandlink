import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageSquare, Clock, ChevronRight } from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "Help & contact" };

const FAQS = [
  {
    q: "How do I pay?",
    a: "You can pay by card, bank transfer or USSD. We never store your card details. Your money is held safely until your sand arrives.",
  },
  {
    q: "What if my sand does not arrive?",
    a: "Press 'Problem with this order' on the order screen. We freeze the payment and decide within 2 working days. If the seller is at fault, you get a full refund.",
  },
  {
    q: "What is the delivery code?",
    a: "We send you a 4-digit code by SMS when you place the order. Give it to the driver on arrival. They enter it to mark the sand delivered. This protects you: only you have the code.",
  },
  {
    q: "How do I know the seller is real?",
    a: “We check every seller's ID and their documents before they can list. You will see a 'Verified' mark and the date we checked. This is not a government licence — it means we have seen their documents.”,
  },
  {
    q: "Can someone order for me?",
    a: "Yes. Call us and a staff member will place the order for you. You will receive an SMS to approve the order and a link to pay, even if you do not have a smartphone.",
  },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar title="Help & contact" back={{ href: "/", label: "Home" }} />

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          <div>
            <h1 className="text-2xl font-bold text-ink">Help &amp; contact</h1>
            <p className="text-ink-600 mt-1">We are here to help. Call us or read the answers below.</p>
          </div>

          {/* Call us CTA */}
          <div
            className="rounded-3xl p-6 text-center"
            style={{ background: "linear-gradient(135deg, #154880, #0D3362)" }}
          >
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
              <Phone size={28} className="text-white" />
            </div>
            <p className="text-xl font-bold text-white mb-1">Call us</p>
            <p className="text-river-200 mb-4">We place the order for you in under 5 minutes.</p>
            <a
              href="tel:+234"
              className="inline-flex items-center gap-2 bg-white text-river font-bold text-lg px-8 py-3 rounded-2xl hover:bg-river-50 transition-fast"
            >
              <Phone size={20} />
              Call SandLink
            </a>
            <p className="text-river-200 text-sm mt-4 flex items-center justify-center gap-1.5">
              <Clock size={14} />
              Open 8:00 am &ndash; 5:00 pm, Monday to Saturday
            </p>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-xl font-bold text-ink mb-4">Common questions</h2>
            <div className="card overflow-hidden divide-y divide-ink-100">
              {FAQS.map((faq, i) => (
                <details key={i} className="group">
                  <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none
                                      hover:bg-ink-50 transition-fast">
                    <span className="text-base font-semibold text-ink">{faq.q}</span>
                    <ChevronRight
                      size={18}
                      className="text-ink-400 flex-shrink-0 transition-transform duration-200 group-open:rotate-90"
                    />
                  </summary>
                  <div className="px-5 pb-4 text-base text-ink-600 leading-relaxed bg-ink-50/50">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Other links */}
          <div className="card overflow-hidden divide-y divide-ink-100">
            {[
              { href: "/sign-up", icon: MessageSquare, label: "Create an account" },
              { href: "/terms",   icon: MessageSquare, label: "Terms and conditions" },
              { href: "/privacy", icon: MessageSquare, label: "Privacy notice" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="flex items-center gap-4 px-5 py-4 hover:bg-ink-50 transition-fast"
              >
                <l.icon size={18} className="text-ink-400" />
                <span className="flex-1 text-base font-medium text-ink">{l.label}</span>
                <ChevronRight size={16} className="text-ink-300" />
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
