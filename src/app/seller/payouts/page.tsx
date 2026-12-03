import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, XCircle, AlertTriangle, TrendingUp, Wallet } from "lucide-react";
import SellerNav from "@/components/SellerNav";

export const metadata: Metadata = { title: "My payouts" };

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

type PayoutStatus = "paid" | "pending" | "held";

const PAYOUTS: { id: string; orderId: string; date: string; gross: number; fee: number; net: number; status: PayoutStatus }[] = [
  { id: "P-041", orderId: "SL-2026-00831", date: "18 Nov 2026", gross: 42000, fee: 2520, net: 39480, status: "paid" },
  { id: "P-040", orderId: "SL-2026-00819", date: "17 Nov 2026", gross: 36000, fee: 2160, net: 33840, status: "paid" },
  { id: "P-039", orderId: "SL-2026-00805", date: "15 Nov 2026", gross: 21000, fee: 1260, net: 19740, status: "paid" },
  { id: "P-038", orderId: "SL-2026-00812", date: "15 Nov 2026", gross: 42000, fee: 2520, net: 0,     status: "held" },
  { id: "P-037", orderId: "SL-2026-00779", date: "10 Nov 2026", gross: 18000, fee: 1080, net: 16920, status: "pending" },
];

const STATUS_CONFIG: Record<PayoutStatus, { Icon: typeof Wallet; iconColor: string; badge: string }> = {
  paid:    { Icon: CheckCircle2,  iconColor: "text-success",   badge: "badge-green"  },
  pending: { Icon: TrendingUp,    iconColor: "text-river",     badge: "badge-blue"   },
  held:    { Icon: AlertTriangle, iconColor: "text-amber-500", badge: "badge-orange" },
};
const STATUS_LABEL: Record<PayoutStatus, string> = { paid: "Paid", pending: "Pending", held: "Held — dispute" };

export default function SellerPayoutsPage() {
  const totalPaid    = PAYOUTS.filter((p) => p.status === "paid").reduce((s, p) => s + p.net, 0);
  const totalPending = PAYOUTS.filter((p) => p.status === "pending").reduce((s, p) => s + p.net, 0);
  const thisMonth    = PAYOUTS.filter((p) => p.date.includes("Nov 2026") && p.status === "paid").reduce((s, p) => s + p.net, 0);

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/seller/account" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Account</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">My payouts</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {/* Summary */}
          <div className="card p-5">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-4">Payout summary</p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Total received", value: fmt(totalPaid),    color: "text-success" },
                { label: "This month",     value: fmt(thisMonth),    color: "text-river" },
                { label: "Pending",        value: fmt(totalPending), color: "text-ink" },
              ].map((s) => (
                <div key={s.label}>
                  <p className={`text-base font-black ${s.color} leading-tight`}>{s.value}</p>
                  <p className="text-xs text-ink-400 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-ink-100 flex items-start gap-2">
              <TrendingUp size={13} className="text-river flex-shrink-0 mt-0.5" />
              <p className="text-xs text-ink-500">Payouts include a 6% SandLink platform fee deducted from each order total.</p>
            </div>
          </div>

          {/* Payout list */}
          <div className="space-y-3">
            {PAYOUTS.map((p) => {
              const cfg = STATUS_CONFIG[p.status];
              const Icon = cfg.Icon;
              return (
                <div key={p.id} className="card p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-cream rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className={cfg.iconColor} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-ink">{p.orderId}</p>
                        <span className={cfg.badge}>{STATUS_LABEL[p.status]}</span>
                      </div>
                      <p className="text-xs text-ink-400 mt-0.5">{p.date}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-ink-100 text-center">
                    <div><p className="text-xs text-ink-400">Order total</p><p className="text-sm font-bold text-ink mt-0.5">{fmt(p.gross)}</p></div>
                    <div><p className="text-xs text-ink-400">Fee (6%)</p><p className="text-sm font-bold text-ink-300 mt-0.5">−{fmt(p.fee)}</p></div>
                    <div><p className="text-xs text-ink-400">Your pay</p><p className={`text-sm font-bold mt-0.5 ${p.net > 0 ? "text-success" : "text-ink-300"}`}>{p.net > 0 ? fmt(p.net) : "Held"}</p></div>
                  </div>
                  {p.status === "held" && (
                    <div className="mt-3 pt-3 border-t border-ink-100 flex items-center gap-2">
                      <XCircle size={13} className="text-amber-500 flex-shrink-0" />
                      <p className="text-xs text-ink-500">Payment is held pending dispute resolution.</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </main>

      <SellerNav active="payouts" />

    </div>
  );
}
