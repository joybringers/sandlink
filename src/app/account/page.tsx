import type { Metadata } from "next";
import Link from "next/link";
import {
  Package, ChevronRight, CheckCircle2, Clock,
  Truck, AlertCircle, User, Phone, LogOut
} from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "My account" };

const ORDER_HISTORY = [
  {
    id: "SL-2026-00847",
    sand: "Sharp Sand · 1 load · 5T",
    seller: "Obinna Sand Supplies",
    date: "17 Nov 2026",
    amount: 21000,
    status: "placed",
    statusLabel: "Placed",
    statusColor: "badge-blue",
  },
  {
    id: "SL-2026-00799",
    sand: "Plaster Sand · 1 load · 10T",
    seller: "Chukwuemeka Sand",
    date: "14 Nov 2026",
    amount: 31200,
    status: "done",
    statusLabel: "Delivered",
    statusColor: "badge-green",
  },
  {
    id: "SL-2026-00744",
    sand: "Sharp Sand · 2 loads · 5T",
    seller: "Obinna Sand Supplies",
    date: "05 Nov 2026",
    amount: 42000,
    status: "done",
    statusLabel: "Delivered",
    statusColor: "badge-green",
  },
  {
    id: "SL-2026-00681",
    sand: "Filling Sand · 1 load · 5T",
    seller: "Nwosu Building Materials",
    date: "28 Oct 2026",
    amount: 16500,
    status: "refunded",
    statusLabel: "Refunded",
    statusColor: "badge-gray",
  },
];

const STATUS_ICONS: Record<string, typeof Package> = {
  placed:   Clock,
  accepted: Truck,
  on_way:   Truck,
  delivered: CheckCircle2,
  done:     CheckCircle2,
  refunded: AlertCircle,
};

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

export default function AccountPage() {
  const totalSpent = ORDER_HISTORY.filter(o => o.status === "done").reduce((s, o) => s + o.amount, 0);
  const ordersDone = ORDER_HISTORY.filter(o => o.status === "done").length;

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar title="My account" back={{ href: "/" }} />

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          {/* Profile card */}
          <div className="card p-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-river-50 flex items-center justify-center">
                <User size={28} className="text-river" />
              </div>
              <div className="flex-1">
                <h1 className="text-xl font-bold text-ink">Nnamdi Ezenwachi</h1>
                <div className="flex items-center gap-1.5 text-sm text-ink-500 mt-0.5">
                  <Phone size={13} />
                  <span>+234 807 XXX XXXX</span>
                </div>
              </div>
              <Link href="/account/edit" className="text-sm font-semibold text-river hover:underline">
                Edit
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-5">
              <div className="bg-ink-50 rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-ink">{ordersDone}</p>
                <p className="text-xs text-ink-400 mt-0.5">Orders done</p>
              </div>
              <div className="bg-ink-50 rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-ink">{fmt(totalSpent)}</p>
                <p className="text-xs text-ink-400 mt-0.5">Total spent</p>
              </div>
            </div>
          </div>

          {/* Active order banner */}
          <Link
            href="/order/tracking"
            className="card-hover flex items-center gap-4 p-4"
          >
            <div className="w-10 h-10 rounded-xl bg-river-50 flex items-center justify-center flex-shrink-0">
              <Truck size={20} className="text-river" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-ink">Order in progress</p>
              <p className="text-sm text-ink-500">SL-2026-00847 &middot; Sharp Sand</p>
            </div>
            <span className="badge-blue">Track</span>
            <ChevronRight size={16} className="text-ink-300" />
          </Link>

          {/* Order history */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-3">Order history</h2>
            <div className="space-y-3">
              {ORDER_HISTORY.map((o) => {
                const StatusIcon = STATUS_ICONS[o.status] ?? Package;
                return (
                  <Link
                    key={o.id}
                    href={`/order/tracking?id=${o.id}`}
                    className="card-hover block p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        o.status === "done" ? "bg-green-50" :
                        o.status === "placed" || o.status === "accepted" ? "bg-river-50" :
                        o.status === "on_way" ? "bg-blue-50" : "bg-ink-50"
                      }`}>
                        <StatusIcon
                          size={18}
                          className={
                            o.status === "done" ? "text-success" :
                            o.status === "placed" || o.status === "accepted" ? "text-river" :
                            o.status === "on_way" ? "text-river" : "text-ink-400"
                          }
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-ink">{o.id}</p>
                          <span className={o.statusColor}>{o.statusLabel}</span>
                        </div>
                        <p className="text-sm text-ink-600 mt-0.5 truncate">{o.sand}</p>
                        <p className="text-xs text-ink-400 mt-0.5">{o.seller} &middot; {o.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-ink-100">
                      <span className="text-base font-bold text-ink">{fmt(o.amount)}</span>
                      <div className="flex items-center gap-1 text-sm text-river font-semibold">
                        View order
                        <ChevronRight size={14} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Account links */}
          <div className="card divide-y divide-ink-100">
            {[
              { href: "/help",    label: "Help & contact",   sub: "FAQs, call us" },
              { href: "/terms",   label: "Terms",            sub: "Buyer and seller terms" },
              { href: "/privacy", label: "Privacy notice",   sub: "How we use your data" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="flex items-center gap-3 p-4 hover:bg-ink-50 transition-fast"
              >
                <div className="flex-1">
                  <p className="text-base font-semibold text-ink">{l.label}</p>
                  <p className="text-xs text-ink-400 mt-0.5">{l.sub}</p>
                </div>
                <ChevronRight size={16} className="text-ink-300" />
              </Link>
            ))}
          </div>

          {/* Sign out */}
          <button className="w-full h-12 flex items-center justify-center gap-2 border border-ink-200 rounded-2xl text-sm font-semibold text-ink-600 hover:bg-ink-50 transition-fast">
            <LogOut size={16} />
            Sign out
          </button>

        </div>
      </main>
    </div>
  );
}
