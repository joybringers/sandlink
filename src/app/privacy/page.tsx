import type { Metadata } from "next";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "Privacy notice" };

const SECTIONS = [
  {
    heading: "1. Who we are",
    body: `SandLink is a service operated by ELMORIL LTD. This notice explains how we collect, use, and protect your personal information when you use the SandLink app or website.`,
  },
  {
    heading: "2. Information we collect",
    body: `We collect your name, phone number, and delivery address when you register or place an order. We also collect your order history, payment records, and any messages you send through the dispute system. Drivers and field agents provide their location during active deliveries.`,
  },
  {
    heading: "3. How we use your information",
    body: `We use your information to process your orders, verify your identity, send SMS delivery codes and order updates, resolve disputes, and improve the platform. We do not sell your data to third parties.`,
  },
  {
    heading: "4. SMS messages",
    body: `By registering, you consent to receive transactional SMS messages including order confirmations, delivery codes, and payment links. You can opt out of marketing messages at any time by replying STOP to any marketing SMS.`,
  },
  {
    heading: "5. Payment data",
    body: `Payments are processed by our licensed payment partner. We do not store your card details. We retain payment reference numbers and amounts for accounting and dispute resolution purposes.`,
  },
  {
    heading: "6. Document verification",
    body: `Sellers and drivers submit identity and business documents during registration. These documents are stored securely and accessed only by authorised ELMORIL LTD staff and field agents conducting verification checks.`,
  },
  {
    heading: "7. How long we keep your data",
    body: `We keep your account data for as long as your account is active, plus 2 years after closure for legal and accounting purposes. You may request deletion of your data at any time, subject to legal obligations.`,
  },
  {
    heading: "8. Your rights",
    body: `You have the right to access, correct, or delete the personal data we hold about you. Contact us at privacy@sandlink.ng to make a request. We will respond within 30 days.`,
  },
  {
    heading: "9. Security",
    body: `We use industry-standard encryption for data in transit and at rest. We require all staff with access to personal data to follow strict access controls and confidentiality obligations.`,
  },
  {
    heading: "10. Changes to this notice",
    body: `We may update this notice when our practices change. We will notify you by SMS or in-app message before material changes take effect. The current version is always at this page.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar title="Privacy notice" back={{ href: "/account" }} />

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto">

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-ink">Privacy notice</h1>
            <p className="text-sm text-ink-400 mt-1">Effective date: 1 November 2026</p>
          </div>

          <div className="space-y-8">
            {SECTIONS.map((s) => (
              <section key={s.heading}>
                <h2 className="text-lg font-bold text-ink mb-2">{s.heading}</h2>
                <p className="text-base text-ink-700 leading-relaxed">{s.body}</p>
              </section>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-ink-100">
            <p className="text-sm text-ink-400">
              ELMORIL LTD &middot; privacy@sandlink.ng
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}
