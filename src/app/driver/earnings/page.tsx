import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, CheckCircle2, XCircle, AlertTriangle,
  ChevronRight, TrendingUp, Wallet
} from "lucide-react";

export const metadata: Metadata = { title: "My earnings" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

type PayoutStatus = "paid" | "pending" | "held";

const PAYOUTS: {
  id: string;
  orderId: string;
  date: string;
  loads: string;
  gross: number;
  net: number;
  status: PayoutStatus;
  statusLabel: string;
}[] = [
  { id: "P-031", orderId: "SL-2026-00831", date: "18 Nov 2026", loads: "2×5T", gross: 2800, net: 2800, status: "paid",    statusLabel: "Paid" },
  { id: "P-030", orderId: "SL-2026-00819", date: "17 Nov 2026", loads: "1×10T", gross: 2800, net: 2800, status: "paid",    statusLabel: "Paid" },
  { id: "P-029", orderId: "SL-2026-00805", date: "15 Nov 2026", loads: "1×5T",  gross: 1400, net: 1400, status: "paid",    statusLabel: "Paid" },
  { id: "P-028", orderId: "SL-2026-00798", date: "14 Nov 2026", loads: "2×5T",  gross: 2800, net: 2800, status: "paid",    statusLabel: "Paid" },
  { id: "P-027", orderId: "SL-2026-00791", date: "13 Nov 2026", loads: "1×5T",  gross: 1400, net: 0,    status: "held",    statusLabel: "Held — cancelled" },
  { id: "P-026", orderId: "SL-2026-00779", date: "10 Nov 2026", loads: "1×5T",  gross: 1400, net: 1400, status: "pending", statusLabel: "Pending" },
];

const STATUS_CONFIG: Record<PayoutStatus, { Icon: typeof Wallet; color: string; badge: string }> = {
  paid:    { Icon: CheckCircle2,  color: "text-success",   badge: "badge-green"  },
  pending: { Icon: TrendingUp,    color: "text-river",     badge: "badge-blue"   },
  held:    { Icon: AlertTriangle, color: "text-amber-500", badge: "badge-orange" },
};

export default function DriverEarningsPage() {
  const totalPaid    = PAYOUTS.filter((p) => p.status === "paid").reduce((s, p) => s + p.net, 0);
  const totalPending = PAYOUTS.filter((p) => p.status === "pending").reduce((s, p) => s + p.net, 0);
  const thisMonth    = PAYOUTS.filter((p) => p.date.includes("Nov 2026") && p.status === "paid").reduce((s, p) => s + p.net, 0);

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/driver/account"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Account</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">My earnings</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {/* Summary card */}
          <div className="card p-5">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-4">Earnings summary</p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Total received",  value: fmt(totalPaid),    color: "text-success" },
                { label: "This month",      value: fmt(thisMonth),    color: "text-river" },
                { label: "Pending",         value: fmt(totalPending), color: "text-ink" },
              ].map((s) => (
                <div key={s.label}>
                  <p className={`text-base font-black ${s.color} leading-tight`}>{s.value}</p>
                  <p className="text-xs text-ink-400 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-ink-100 flex items-start gap-2">
              <TrendingUp size={13} className="text-river flex-shrink-0 mt-0.5" />
              <p className="text-xs text-ink-500">
                Earnings are released immediately once the buyer confirms delivery with their 4-digit SMS code.
              </p>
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
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className={cfg.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-ink">{p.orderId}</p>
                        <span className={cfg.badge}>{p.statusLabel}</span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5 text-xs text-ink-400">
                        <span>{p.date}</span>
                        <span>·</span>
                        <span>{p.loads} load</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-ink-100">
                    <div>
                      <p className="text-xs text-ink-400">Gross</p>
                      <p className="text-sm font-bold text-ink mt-0.5">{fmt(p.gross)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-ink-400">Deductions</p>
                      <p className="text-sm font-bold text-ink-300 mt-0.5">Nil</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-ink-400">Your pay</p>
                      <p className={`text-sm font-bold mt-0.5 ${p.net > 0 ? "text-success" : "text-ink-300"}`}>
                        {p.net > 0 ? fmt(p.net) : "Nil"}
                      </p>
                    </div>
                  </div>

                  {p.status === "held" && (
                    <div className="mt-3 pt-3 border-t border-ink-100 flex items-center gap-2">
                      <XCircle size={13} className="text-amber-500 flex-shrink-0" />
                      <p className="text-xs text-ink-500">Order was cancelled before delivery. No payout applies.</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </main>

    </div>
  );
}
