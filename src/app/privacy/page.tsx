import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = { title: "Privacy policy" };

const SECTIONS = [
  {
    heading: "1. What data we collect",
    body: "We collect your phone number, name (for sellers and drivers), delivery addresses, order history, and device identifiers. For sellers and drivers, we also collect business registration details and verification documents.",
  },
  {
    heading: "2. How we use your data",
    body: "We use your data to process orders, send SMS delivery codes and notifications, verify seller and driver identities, resolve disputes, and improve the SandLink platform.",
  },
  {
    heading: "3. SMS and notifications",
    body: "By creating an account you consent to receive transactional SMS messages including order updates, delivery codes, and account alerts. You may not opt out of transactional messages without closing your account.",
  },
  {
    heading: "4. Sharing your data",
    body: "We share your phone number and delivery address with the seller and driver assigned to your order. We do not sell your data to third parties. We may share data with law enforcement where required by Nigerian law.",
  },
  {
    heading: "5. Payment data",
    body: "Payment is processed through our escrow partner. We do not store card or bank details. We retain transaction records for 7 years as required by Nigerian financial regulations.",
  },
  {
    heading: "6. Data retention",
    body: "We retain your account data for as long as your account is active. If you close your account, we retain anonymised transaction records for 7 years. You may request deletion of personal data by contacting support.",
  },
  {
    heading: "7. Your rights",
    body: "You have the right to access, correct, or request deletion of your personal data. Contact support@sandlink.ng to exercise these rights. We will respond within 30 days.",
  },
  {
    heading: "8. Security",
    body: "We use industry-standard encryption for data in transit and at rest. Access to personal data is restricted to authorised staff. We will notify you in the event of a data breach that affects your account.",
  },
  {
    heading: "9. Changes to this policy",
    body: "We may update this policy at any time. We will notify you by SMS or in-app notice before changes take effect.",
  },
  {
    heading: "10. Contact",
    body: "For privacy-related questions, contact privacy@sandlink.ng or write to ELMORIL LTD, Abakaliki, Ebonyi State, Nigeria.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Privacy policy</h1>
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
