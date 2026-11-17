import type { Metadata } from "next";
import Link from "next/link";
import {
  TrendingUp, Clock, CheckCircle2, ChevronRight,
  LayoutDashboard, Package, List, Wallet, User
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Payouts" };

const PENDING_PAYOUTS = [
  {
    id: "PO-00047",
    orderId: "SL-2026-00812",
    amount: 18240,
    status: "Delivery confirmed",
    paysOn: "Within 24 hours",
  },
];

const PAYOUT_HISTORY = [
  { id: "PO-00046", orderId: "SL-2026-00799", amount: 29700, paidOn: "14 Nov 2026", method: "Bank transfer" },
  { id: "PO-00045", orderId: "SL-2026-00781", amount: 13160, paidOn: "11 Nov 2026", method: "Bank transfer" },
  { id: "PO-00044", orderId: "SL-2026-00756", amount: 17390, paidOn: "08 Nov 2026", method: "Bank transfer" },
  { id: "PO-00043", orderId: "SL-2026-00744", amount: 29700, paidOn: "05 Nov 2026", method: "Bank transfer" },
];

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const NAV = [
  { href: "/seller/dashboard", label: "Dashboard", Icon: LayoutDashboard, active: false },
  { href: "/seller/orders",    label: "Orders",    Icon: Package,          active: false },
  { href: "/seller/listings",  label: "Listings",  Icon: List,             active: false },
  { href: "/seller/payouts",   label: "Payouts",   Icon: Wallet,           active: true  },
  { href: "/seller/account",   label: "Account",   Icon: User,             active: false },
];

export default function SellerPayoutsPage() {
  const totalThisMonth = PAYOUT_HISTORY.reduce((s, p) => s + p.amount, 0);

  return (
    <div className="min-h-screen flex flex-col bg-cream pb-24">

      <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-ink-200/30">
        <div className="page-wrapper flex items-center justify-between h-16">
          <Logo size="sm" />
        </div>
      </header>

      <main className="flex-1 px-4 py-6">
        <div className="page-wrapper space-y-6">

          <div>
            <h1 className="text-2xl font-bold text-ink">Payouts</h1>
            <p className="text-ink-500 text-sm mt-1">
              Money is paid within 24 hours of delivery confirmation.
            </p>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-2 gap-3">
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={18} className="text-river" />
                <span className="text-xs text-ink-400 font-medium">This month</span>
              </div>
              <p className="text-xl font-bold text-ink">{fmt(totalThisMonth)}</p>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock size={18} className="text-amber-600" />
                <span className="text-xs text-ink-400 font-medium">Pending</span>
              </div>
              <p className="text-xl font-bold text-ink">
                {fmt(PENDING_PAYOUTS.reduce((s, p) => s + p.amount, 0))}
              </p>
            </div>
          </div>

          {/* Bank account */}
          <div className="card p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-ink-500">Payout account</p>
                <p className="text-base font-bold text-ink mt-1">First Bank &middot; **** 7412</p>
                <p className="text-sm text-ink-500">Chukwuemeka Obinna</p>
              </div>
              <button className="text-sm font-semibold text-river hover:underline">
                Change
              </button>
            </div>
          </div>

          {/* Pending payouts */}
          {PENDING_PAYOUTS.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-ink mb-3">Pending payouts</h2>
              <div className="space-y-3">
                {PENDING_PAYOUTS.map((p) => (
                  <div key={p.id} className="card p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <p className="text-sm font-bold text-ink">{p.id}</p>
                        <p className="text-xs text-ink-400">Order {p.orderId}</p>
                      </div>
                      <span className="text-xl font-bold text-river">{fmt(p.amount)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-success" />
                      <span className="text-sm text-ink-600">{p.status}</span>
                      <span className="text-sm text-ink-400">&middot;</span>
                      <span className="text-sm font-medium text-river">{p.paysOn}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Payout history */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-3">Payout history</h2>
            <div className="card divide-y divide-ink-100">
              {PAYOUT_HISTORY.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-3 p-4 hover:bg-ink-50 transition-fast cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={18} className="text-success" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-ink">{p.id}</p>
                    <p className="text-xs text-ink-400">{p.orderId} &middot; {p.paidOn}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-bold text-ink">{fmt(p.amount)}</p>
                    <p className="text-xs text-ink-400">{p.method}</p>
                  </div>
                  <ChevronRight size={16} className="text-ink-300" />
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-ink-200/60 z-50">
        <div className="page-wrapper flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-fast ${
                n.active ? "text-river" : "text-ink-400 hover:text-ink-600"
              }`}
            >
              <n.Icon size={22} strokeWidth={n.active ? 2.5 : 2} />
              {n.label}
            </Link>
          ))}
        </div>
      </nav>

    </div>
  );
}
