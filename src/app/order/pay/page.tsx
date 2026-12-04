"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2, Shield, CreditCard, Smartphone,
  Lock, Info
} from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

function fmt(n: number) {
  return "\u20A6" + n.toLocaleString("en-NG");
}

const PAY_METHODS = [
  { id: "card",  Icon: CreditCard,  label: "Card",          sub: "Visa, Mastercard" },
  { id: "bank",  Icon: Smartphone,  label: "Bank transfer",  sub: "Any Nigerian bank" },
  { id: "ussd",  Icon: Smartphone,  label: "USSD",           sub: "No internet needed" },
];

const ORDER_ROWS = [
  { label: "Sharp Sand \u00B7 5 tonne truck",  value: "1 load" },
  { label: "Delivery slot",                    value: "Wed 19 Nov \u00B7 Morning" },
  { label: "Delivery to",                      value: "Abakaliki \u00B7 Kpirikpiri" },
];

const TOTAL = 21000;

export default function PayPage() {
  const router = useRouter();
  const [payMethod, setPayMethod] = useState("card");

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar
        back={{ href: "/order/address" }}
        step={{ current: 3, total: 3 }}
        title="Pay"
      />

      <main className="flex-1 px-4 py-6 pb-36">
        <div className="page-wrapper mx-auto space-y-6">

          <div>
            <h1 className="text-2xl font-bold text-ink">Check and pay</h1>
            <p className="text-ink-600 mt-1">
              Check your order. The price will not change after you pay.
            </p>
          </div>

          {/* Order summary */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 bg-river">
              <p className="text-sm text-river-200 mb-0.5">Ordering from</p>
              <p className="text-lg font-bold text-white">Obinna Sand Supplies</p>
              <p className="text-sm text-river-200">Verified seller &middot; Abakaliki</p>
            </div>
            <div className="px-5 py-4 space-y-3">
              {ORDER_ROWS.map((r) => (
                <div key={r.label} className="flex justify-between text-base">
                  <span className="text-ink-500">{r.label}</span>
                  <span className="font-semibold text-ink">{r.value}</span>
                </div>
              ))}
            </div>
            <div className="px-5 pb-4 pt-0 space-y-2 border-t border-ink-100">
              <div className="flex justify-between text-base text-ink-600">
                <span>Sand (1 load)</span>
                <span>{fmt(18500)}</span>
              </div>
              <div className="flex justify-between text-base text-ink-600">
                <span>Delivery fee</span>
                <span>{fmt(2500)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-ink pt-1 border-t border-ink-200">
                <span>Total you pay</span>
                <span>{fmt(TOTAL)}</span>
              </div>
              <div className="flex items-start gap-1.5 text-xs text-ink-400 pt-1">
                <Info size={12} className="flex-shrink-0 mt-0.5" />
                <span>No VAT. The seller has not registered for VAT.</span>
              </div>
            </div>
          </div>

          {/* Payment method */}
          <div>
            <label className="input-label">How do you want to pay?</label>
            <div className="space-y-2">
              {PAY_METHODS.map((m) => {
                const active = payMethod === m.id;
                return (
                  <label
                    key={m.id}
                    className={`card flex items-center gap-4 p-4 cursor-pointer transition-all ${
                      active ? "ring-2 ring-river" : "hover:shadow-card-hover"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={m.id}
                      checked={active}
                      onChange={() => setPayMethod(m.id)}
                      className="sr-only"
                    />
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${active ? "bg-river-50" : "bg-ink-50"}`}>
                      <m.Icon size={20} className={active ? "text-river" : "text-ink-400"} />
                    </div>
                    <div className="flex-1">
                      <p className="text-base font-semibold text-ink">{m.label}</p>
                      <p className="text-sm text-ink-400">{m.sub}</p>
                    </div>
                    {active && <CheckCircle2 size={20} className="text-river" />}
                  </label>
                );
              })}
            </div>
          </div>

          {/* Security note */}
          <div className="bg-green-50 rounded-2xl p-4 flex items-start gap-3">
            <Lock size={18} className="text-success flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-green-800">Your money is safe</p>
              <p className="text-sm text-green-700 leading-relaxed">
                Payment is processed by a licensed provider. We hold your money until
                your sand arrives. If the sand does not come, you get a full refund.
                We never store your card details.
              </p>
            </div>
          </div>

          {/* Terms */}
          <p className="text-sm text-ink-400 text-center leading-relaxed">
            By paying you agree to our{" "}
            <Link href="/terms" className="text-river underline">Terms</Link>
            {" "}and{" "}
            <Link href="/privacy" className="text-river underline">Privacy notice</Link>.
          </p>

        </div>
      </main>

      {/* Sticky CTA */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-6 pt-4"
        style={{ background: "linear-gradient(to top, rgba(251,246,236,1) 0%, rgba(251,246,236,0) 100%)" }}
      >
        <div className="page-wrapper mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2 text-sm text-ink-500">
            <Shield size={14} />
            <span>{fmt(TOTAL)} held safely until delivery</span>
          </div>
          <button
            onClick={() => router.push("/order/confirm")}
            className="btn-primary w-full"
          >
            <Lock size={18} />
            Pay {fmt(TOTAL)} now
          </button>
        </div>
      </div>
    </div>
  );
}