import type { Metadata } from "next";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "Terms of use" };

const SECTIONS = [
  {
    heading: "1. About SandLink",
    body: `SandLink is an online marketplace operated by ELMORIL LTD that connects buyers of sand and aggregates with verified sellers in Ebonyi State, Nigeria. By using this platform you agree to these terms.`,
  },
  {
    heading: "2. Who can use SandLink",
    body: `You must be at least 18 years old and resident in Nigeria. You must provide a valid Nigerian phone number. You are responsible for keeping your account secure. Do not share your OTP with anyone.`,
  },
  {
    heading: "3. Placing an order",
    body: `When you place an order you agree to pay the full amount shown at checkout. Payment is held in escrow until you confirm delivery or the platform resolves a dispute. All orders are subject to seller acceptance and product availability.`,
  },
  {
    heading: "4. Delivery",
    body: `Deliveries are made between 08:00 and 17:00, Monday to Saturday. Delivery slots are estimates. SandLink is not liable for delays caused by traffic, weather, or events outside our control. You will receive a 4-digit delivery code by SMS. Share this code only with the driver at the point of delivery.`,
  },
  {
    heading: "5. Payments and escrow",
    body: `Funds are held in escrow from the time of payment until delivery is confirmed. The escrow is released to the seller after you enter your delivery code or after 24 hours if no dispute is raised. SandLink charges a 6% platform fee deducted from the seller payout. No fee is charged to buyers.`,
  },
  {
    heading: "6. Cancellations and refunds",
    body: `You may cancel an order before the seller accepts it, with a full refund. After acceptance, cancellations are at the seller's discretion. If you receive the wrong product or the delivery fails, raise a dispute within 24 hours of the delivery event. Refunds are processed within 3 to 5 business days.`,
  },
  {
    heading: "7. Seller obligations",
    body: `Sellers must supply the sand type and quantity as listed. Sellers must respond to orders within 2 hours. Sellers must hold valid identification and business documents. ELMORIL LTD reserves the right to suspend or remove any seller for non-compliance.`,
  },
  {
    heading: "8. Disputes",
    body: `If a buyer and seller cannot resolve a dispute, ELMORIL LTD will review the evidence and make a binding decision. We may request photos, call parties, or send a field agent to verify a claim.`,
  },
  {
    heading: "9. Limitation of liability",
    body: `ELMORIL LTD is a marketplace operator, not a sand supplier. We are not liable for the quality of sand, any damage caused during delivery, or losses arising from a seller's failure to fulfil an order beyond the refund of the escrowed amount.`,
  },
  {
    heading: "10. Changes to these terms",
    body: `We may update these terms at any time. Continued use of the platform after a change means you accept the updated terms. The current version is always available at this page.`,
  },
  {
    heading: "11. Contact",
    body: `For questions about these terms contact us at support@sandlink.ng or call the help line shown in the app.`,
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar title="Terms of use" back={{ href: "/account" }} />

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto">

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-ink">Terms of use</h1>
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
              ELMORIL LTD &middot; Registered in Nigeria &middot; RC 1234567
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}
