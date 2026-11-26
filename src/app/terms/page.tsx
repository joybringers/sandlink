import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = { title: "Terms of service" };

const SECTIONS = [
  {
    heading: "1. About SandLink",
    body: "SandLink is a marketplace operated by ELMORIL LTD that connects sand buyers with verified sand sellers and delivery drivers in Ebonyi State, Nigeria. By using this platform you agree to these terms.",
  },
  {
    heading: "2. Accounts",
    body: "You must be 18 or older to use SandLink. You are responsible for keeping your account secure. We use phone number verification via SMS OTP. You may not share your account.",
  },
  {
    heading: "3. Orders and payment",
    body: "Payment is collected at the time of order and held in escrow. It is released to the seller only after you confirm delivery with your 4-digit SMS code. If you do not confirm within 48 hours of reported delivery, payment is released automatically.",
  },
  {
    heading: "4. Platform fee",
    body: "SandLink charges sellers a 6% commission on each completed order. This fee is deducted from the payout before it is released. Buyers pay the listed price with no additional charges.",
  },
  {
    heading: "5. Disputes",
    body: "If there is a problem with your delivery, raise a dispute within 24 hours using the app. SandLink will review and resolve disputes within 48 hours. Our decision is final.",
  },
  {
    heading: "6. Deliveries",
    body: "Deliveries are made on business days between 08:00 and 17:00. SandLink assigns drivers and is not responsible for delays caused by traffic, weather, or seller unavailability.",
  },
  {
    heading: "7. Prohibited conduct",
    body: "You may not use SandLink to defraud other users, submit false disputes, manipulate reviews, or violate any applicable law. We may suspend or permanently ban accounts that breach these terms.",
  },
  {
    heading: "8. Limitation of liability",
    body: "SandLink’s liability is limited to the value of the order in dispute. We are not liable for indirect, consequential, or incidental losses.",
  },
  {
    heading: "9. Changes to terms",
    body: "We may update these terms at any time. We will notify you by SMS or in-app notice. Continued use of SandLink after notification constitutes acceptance.",
  },
  {
    heading: "10. Governing law",
    body: "These terms are governed by the laws of the Federal Republic of Nigeria. Disputes are subject to the jurisdiction of Nigerian courts.",
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Terms of service</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-sm mx-auto">
          <p className="text-xs text-ink-400 mb-6">Last updated: 18 November 2026</p>
          <div className="space-y-6">
            {SECTIONS.map((s) => (
              <div key={s.heading}>
                <h2 className="text-sm font-bold text-ink mb-2">{s.heading}</h2>
                <p className="text-sm text-ink-500 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-ink-100">
            <p className="text-xs text-ink-400 text-center">ELMORIL LTD &nbsp;·&nbsp; RC 123456 &nbsp;·&nbsp; Abakaliki, Ebonyi State, Nigeria</p>
          </div>
        </div>
      </main>
    </div>
  );
}
