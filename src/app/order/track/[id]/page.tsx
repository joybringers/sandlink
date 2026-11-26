"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  Package, Truck, CheckCircle2, AlertTriangle,
  Phone, ArrowRight, ArrowLeft
} from "lucide-react";

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

type OrderStatus = "placed" | "accepted" | "on_way" | "delivered" | "done";

const STEPS: { key: OrderStatus; label: string; sub: string }[] = [
  { key: "placed",    label: "Order placed",    sub: "Waiting for seller to accept" },
  { key: "accepted",  label: "Seller accepted",  sub: "Driver being assigned" },
  { key: "on_way",    label: "On the way",        sub: "Driver is heading to you" },
  { key: "delivered", label: "Arrived",           sub: "Confirm delivery with your code" },
  { key: "done",      label: "Completed",         sub: "Delivery confirmed" },
];

const ORDER = {
  id: "SL-2026-00831",
  status: "delivered" as OrderStatus,
  sand: "Sharp Sand",
  loads: "2 × 5T",
  total: 42000,
  slot: "19 Nov · AM",
  seller: { name: "Obinna Sand Supplies", phone: "+234 801 XXX XXXX" },
  driver: { name: "Chukwuemeka Eze", phone: "+234 803 XXX XXXX", plate: "KLA 234 EBY" },
};

export default function TrackOrderPage() {
  const currentIdx = STEPS.findIndex((s) => s.key === ORDER.status);
  const [code, setCode]           = useState(["", "", "", ""]);
  const [confirmed, setConfirmed] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  function handleInput(i: number, val: string) {
    const digit = val.replace(/\D/, "").slice(-1);
    const next = [...code]; next[i] = digit; setCode(next);
    if (digit && i < 3) inputs.current[i + 1]?.focus();
  }
  function handleKeyDown(i: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !code[i] && i > 0) inputs.current[i - 1]?.focus();
  }

  const displayStatus: OrderStatus = confirmed ? "done" : ORDER.status;
  const displayIdx = STEPS.findIndex((s) => s.key === displayStatus);
  const codeComplete = code.every((d) => d !== "");

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/orders" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
            <span className="hidden sm:block text-sm">My orders</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-sm font-bold text-ink truncate">Track order</h1>
            <p className="text-xs text-ink-400">{ORDER.id}</p>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper max-w-sm mx-auto space-y-5">

          {/* Completion banner */}
          {confirmed && (
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-50 border border-green-200">
              <CheckCircle2 size={18} className="text-success flex-shrink-0" />
              <p className="text-sm font-bold text-ink">Delivery confirmed. Payment released to seller.</p>
            </div>
          )}

          {/* Step tracker */}
          <div className="card p-5">
            <div className="space-y-1">
              {STEPS.map((s, i) => {
                const done    = i < displayIdx;
                const active  = i === displayIdx;
                const pending = i > displayIdx;
                return (
                  <div key={s.key} className="flex items-start gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-fast ${done ? "bg-success" : active ? "bg-river" : "bg-ink-100"}`}>
                        {done  ? <CheckCircle2 size={15} className="text-white" /> :
                         active ? <div className="w-3 h-3 rounded-full bg-white" /> :
                         <div className="w-2.5 h-2.5 rounded-full bg-ink-300" />}
                      </div>
                      {i < STEPS.length - 1 && (
                        <div className={`w-0.5 h-6 mt-0.5 ${done ? "bg-success" : "bg-ink-100"}`} />
                      )}
                    </div>
                    <div className="flex-1 pt-1 pb-3">
                      <p className={`text-sm font-bold ${pending ? "text-ink-300" : "text-ink"}`}>{s.label}</p>
                      {active && <p className="text-xs text-ink-400 mt-0.5">{s.sub}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4-digit delivery confirmation */}
          {ORDER.status === "delivered" && !confirmed && (
            <div className="card p-5 space-y-4">
              <div>
                <p className="text-sm font-bold text-ink">Confirm your delivery</p>
                <p className="text-xs text-ink-500 mt-1 leading-relaxed">
                  Enter the 4-digit code from your SMS to confirm delivery and release payment to the seller.
                </p>
              </div>
              <div className="flex justify-center gap-3">
                {code.map((d, i) => (
                  <input
                    key={i}
                    ref={(el) => { inputs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={d}
                    placeholder="—"
                    onChange={(e) => handleInput(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    className={`w-14 h-14 text-center text-xl font-black rounded-2xl border-2 outline-none transition-fast bg-white
                      ${d ? "border-river text-river" : "border-ink-200 text-ink-300"}
                      focus:border-river focus:ring-4 focus:ring-river-100`}
                  />
                ))}
              </div>
              <button
                className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
                disabled={!codeComplete}
                onClick={() => codeComplete && setConfirmed(true)}
              >
                Confirm delivery
                <ArrowRight size={16} className="ml-auto" />
              </button>
            </div>
          )}

          {/* Order summary */}
          <div className="card p-4 space-y-2 text-sm">
            <div className="flex justify-between gap-2"><span className="text-ink-400">Sand</span><span className="font-semibold text-ink">{ORDER.sand}</span></div>
            <div className="flex justify-between gap-2"><span className="text-ink-400">Quantity</span><span className="font-semibold text-ink">{ORDER.loads}</span></div>
            <div className="flex justify-between gap-2"><span className="text-ink-400">Slot</span><span className="font-semibold text-ink">{ORDER.slot}</span></div>
            <div className="flex justify-between gap-2 pt-2 border-t border-ink-100"><span className="font-semibold text-ink">Total paid</span><span className="font-black text-river">{fmt(ORDER.total)}</span></div>
          </div>

          {/* Seller / driver */}
          {(ORDER.status === "on_way" || ORDER.status === "delivered" || confirmed) && (
            <div className="card overflow-hidden">
              <div className="px-5 py-3.5 flex items-center gap-4 border-b border-ink-100">
                <Package size={15} className="text-river flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink">{ORDER.seller.name}</p>
                  <p className="text-xs text-ink-400 mt-0.5">Seller</p>
                </div>
                <a href={`tel:${ORDER.seller.phone}`} className="text-sm font-semibold text-river hover:underline flex items-center gap-1">
                  <Phone size={13} />Call
                </a>
              </div>
              <div className="px-5 py-3.5 flex items-center gap-4">
                <Truck size={15} className="text-ink-400 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink">{ORDER.driver.name}</p>
                  <p className="text-xs text-ink-400 mt-0.5">{ORDER.driver.plate}</p>
                </div>
                <a href={`tel:${ORDER.driver.phone}`} className="text-sm font-semibold text-river hover:underline flex items-center gap-1">
                  <Phone size={13} />Call
                </a>
              </div>
            </div>
          )}

          {/* Problem link */}
          {!confirmed && (ORDER.status === "delivered" || ORDER.status === "on_way") && (
            <Link href="/dispute/new" className="flex items-center gap-2 justify-center text-sm font-semibold text-ink-400 hover:text-danger transition-fast py-1">
              <AlertTriangle size={14} />
              Problem with this order?
            </Link>
          )}

          {/* View receipt */}
          {confirmed && (
            <Link href={`/order/${ORDER.id}`} className="btn-primary inline-flex w-full justify-center">
              View receipt
              <ArrowRight size={16} className="ml-auto" />
            </Link>
          )}

        </div>
      </main>
    </div>
  );
}
