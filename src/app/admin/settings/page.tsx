import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Percent, Clock, MessageSquare,
  Calendar, ChevronRight, Info, Bell, Shield, Users
} from "lucide-react";

export const metadata: Metadata = { title: "Platform settings" };

export default function AdminSettingsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/admin"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Admin</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Platform settings</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-8">

          {/* Commission */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Percent size={16} className="text-river" />
              <h2 className="text-base font-bold text-ink">Commission &amp; fees</h2>
            </div>
            <div className="card overflow-hidden">
              <div className="divide-y divide-ink-100">

                <div className="px-5 py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-ink">Platform commission rate</p>
                    <p className="text-xs text-ink-400 mt-0.5">Deducted from seller payout on every completed order</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-2xl font-black text-river">6%</span>
                    <button className="text-xs font-semibold text-river hover:underline">Edit</button>
                  </div>
                </div>

                <div className="px-5 py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-ink">Payout schedule</p>
                    <p className="text-xs text-ink-400 mt-0.5">When seller payouts are released after delivery confirmation</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-sm font-bold text-ink">Immediate</span>
                    <button className="text-xs font-semibold text-river hover:underline">Edit</button>
                  </div>
                </div>

                <div className="px-5 py-4 bg-river-50/50">
                  <div className="flex items-start gap-2">
                    <Info size={14} className="text-river flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-river">
                      Commission rate changes apply to new orders only. Existing orders retain the rate at time of placement.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Delivery hours */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Clock size={16} className="text-river" />
              <h2 className="text-base font-bold text-ink">Delivery hours</h2>
            </div>
            <div className="card overflow-hidden">
              <div className="divide-y divide-ink-100">

                {[
                  { label: "Delivery window",         value: "08:00 – 17:00",  note: "Orders may not be delivered outside this window" },
                  { label: "Seller acceptance window", value: "08:00 – 15:00",  note: "Sellers may not accept orders after this time" },
                  { label: "Acceptance deadline",      value: "2 hours",            note: "After this, unaccepted orders are auto-cancelled" },
                  { label: "Minimum slot notice",      value: "Same day before 10:00 am", note: "Required lead time before a delivery slot" },
                ].map((r) => (
                  <div key={r.label} className="px-5 py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-ink">{r.label}</p>
                      <p className="text-xs text-ink-400 mt-0.5">{r.note}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-sm font-bold text-ink text-right">{r.value}</span>
                      <button className="text-xs font-semibold text-river hover:underline">Edit</button>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </section>

          {/* SMS config */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare size={16} className="text-river" />
              <h2 className="text-base font-bold text-ink">SMS &amp; notifications</h2>
            </div>
            <div className="card overflow-hidden">
              <div className="divide-y divide-ink-100">

                {[
                  { label: "SMS provider",              value: "Termii",    note: "Active provider for OTP and order alerts" },
                  { label: "OTP code length",           value: "4 digits",  note: "Length of verification codes sent to buyers and drivers" },
                  { label: "OTP expiry",                value: "10 minutes",note: "Codes expire after this period" },
                  { label: "Order alert SMS",           value: "On",        note: "Send SMS when order status changes (accepted, on_way, delivered)" },
                  { label: "Payout alert SMS",          value: "On",        note: "Notify seller by SMS when payout is released" },
                ].map((r) => (
                  <div key={r.label} className="px-5 py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-ink">{r.label}</p>
                      <p className="text-xs text-ink-400 mt-0.5">{r.note}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`text-sm font-bold ${r.value === "On" ? "text-success" : "text-ink"}`}>{r.value}</span>
                      <button className="text-xs font-semibold text-river hover:underline">Edit</button>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </section>

          {/* Dispute config */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Shield size={16} className="text-river" />
              <h2 className="text-base font-bold text-ink">Disputes &amp; escrow</h2>
            </div>
            <div className="card overflow-hidden">
              <div className="divide-y divide-ink-100">

                {[
                  { label: "Dispute window",        value: "24 hours",   note: "Buyer may raise a dispute within this period of delivery" },
                  { label: "Dispute SLA",           value: "48 hours",   note: "Target resolution time once a dispute is opened" },
                  { label: "Auto-release escrow",   value: "72 hours",   note: "If buyer does not confirm or dispute, escrow releases automatically" },
                  { label: "Max dispute photos",    value: "5",          note: "Per party, per dispute" },
                ].map((r) => (
                  <div key={r.label} className="px-5 py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-ink">{r.label}</p>
                      <p className="text-xs text-ink-400 mt-0.5">{r.note}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-sm font-bold text-ink">{r.value}</span>
                      <button className="text-xs font-semibold text-river hover:underline">Edit</button>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </section>

          {/* Account management links */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Users size={16} className="text-river" />
              <h2 className="text-base font-bold text-ink">User management</h2>
            </div>
            <div className="card overflow-hidden">
              <div className="divide-y divide-ink-100">
                {[
                  { label: "Seller applications",    sub: "Review pending seller sign-ups",         href: "/admin/sellers" },
                  { label: "Driver management",      sub: "Approve, suspend or track drivers",       href: "/admin/drivers" },
                  { label: "Field agents",           sub: "View agent assignments and reports",      href: "/admin/reports" },
                ].map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    className="px-5 py-4 flex items-center gap-3 hover:bg-ink-50 transition-fast"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-ink">{l.label}</p>
                      <p className="text-xs text-ink-400 mt-0.5">{l.sub}</p>
                    </div>
                    <ChevronRight size={16} className="text-ink-300 flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Maintenance */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Bell size={16} className="text-river" />
              <h2 className="text-base font-bold text-ink">System</h2>
            </div>
            <div className="card overflow-hidden">
              <div className="divide-y divide-ink-100">

                <div className="px-5 py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-ink">Platform status</p>
                    <p className="text-xs text-ink-400 mt-0.5">New orders and deliveries</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="badge-green">Active</span>
                    <button className="text-xs font-semibold text-danger hover:underline">Pause</button>
                  </div>
                </div>

                <div className="px-5 py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-ink">Maintenance banner</p>
                    <p className="text-xs text-ink-400 mt-0.5">Show a notice across all buyer-facing screens</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="badge-gray">Off</span>
                    <button className="text-xs font-semibold text-river hover:underline">Enable</button>
                  </div>
                </div>

                <div className="px-5 py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-ink">Platform version</p>
                    <p className="text-xs text-ink-400 mt-0.5">Current build</p>
                  </div>
                  <span className="text-sm font-bold text-ink">v1.0.0</span>
                </div>

              </div>
            </div>
          </section>

          {/* Legal links */}
          <div className="flex flex-wrap gap-4 pt-2">
            <Link href="/terms"   className="text-sm text-river hover:underline">Terms of service</Link>
            <Link href="/privacy" className="text-sm text-river hover:underline">Privacy notice</Link>
          </div>

        </div>
      </main>

    </div>
  );
}
