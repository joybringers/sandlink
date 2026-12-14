"use client";

import { useRef, useState } from "react";
import { MapPin, Phone, Clock, Package, ChevronRight, Truck } from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";
import { OrderSteps } from "@/components/ui/OrderSteps";

const DELIVERY = {
  orderId: "SL-2026-00812",
  sand: "Plaster Sand · 1 load",
  truck: "10T truck",
  slot: "Mon 17 Nov · Morning",
  buyer: "Buyer in Ikwo",
  address: "Behind Community Secondary School, Ikwo LGA",
  phone: "+234 807 XXX XXXX",
  deliveryCode: "7294",
  sellerName: "Obinna Sand Supplies",
};

export default function DriverDeliveryPage() {
  const [code, setCode] = useState(["", "", "", ""]);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const codeComplete = code.every((d) => d !== "");

  function update(i: number, digit: string) {
    const next = [...code]; next[i] = digit; setCode(next);
    if (digit && i < 3) inputs.current[i + 1]?.focus();
  }
  function handleChange(i: number, e: React.ChangeEvent<HTMLInputElement>) {
    update(i, e.target.value.replace(/\D/g, "").slice(-1));
  }
  function handleKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (code[i]) { update(i, ""); }
      else if (i > 0) { const next = [...code]; next[i-1]=""; setCode(next); inputs.current[i-1]?.focus(); }
    } else if (e.key === "ArrowLeft" && i > 0) { inputs.current[i-1]?.focus(); }
    else if (e.key === "ArrowRight" && i < 3) { inputs.current[i+1]?.focus(); }
  }
  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g,"").slice(0,4);
    if (!pasted) return;
    const next = ["","","",""];
    for (let j=0; j<pasted.length; j++) next[j]=pasted[j];
    setCode(next);
    inputs.current[Math.min(pasted.length, 3)]?.focus();
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar title="Active delivery" />

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper mx-auto space-y-5">

          {/* Order badge */}
          <div
            className="rounded-3xl p-5"
            style={{ background: "linear-gradient(135deg, #154880, #0D3362)" }}
          >
            <p className="text-xs text-river-200 mb-1">Active delivery</p>
            <p className="text-xl font-bold text-white">{DELIVERY.orderId}</p>
            <p className="text-river-200 text-sm mt-1">
              {DELIVERY.sand} &middot; {DELIVERY.truck}
            </p>
            <p className="text-river-200 text-sm">{DELIVERY.slot}</p>
          </div>

          {/* Step tracker */}
          <div className="card p-5">
            <p className="text-xs text-ink-400 font-medium uppercase tracking-wide mb-4">
              Delivery progress
            </p>
            <OrderSteps current="on_way" />
          </div>

          {/* Delivery address */}
          <div className="card p-5">
            <h2 className="text-lg font-bold text-ink mb-4">Drop-off address</h2>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-river" />
              </div>
              <div>
                <p className="text-sm text-ink-500">Buyer in {DELIVERY.buyer.split(" in ")[1]}</p>
                <p className="text-base font-semibold text-ink mt-0.5">{DELIVERY.address}</p>
              </div>
            </div>
            <a
              href={`tel:${DELIVERY.phone}`}
              className="w-full h-12 flex items-center justify-center gap-2 bg-river-50 text-river font-semibold rounded-xl hover:bg-river-100 transition-fast"
            >
              <Phone size={18} />
              Call buyer
            </a>
          </div>

          {/* Delivery code entry */}
          <div className="card p-5">
            <h2 className="text-lg font-bold text-ink mb-2">Enter delivery code</h2>
            <p className="text-sm text-ink-500 mb-5">
              Ask the buyer for their 4-digit code on arrival. Enter it here to confirm delivery.
            </p>
            <div className="flex justify-center gap-3 mb-5" onPaste={handlePaste}>
              {code.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => { inputs.current[i] = el; }}
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={2}
                  value={d}
                  onChange={(e) => handleChange(i, e)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  onFocus={(e) => e.target.select()}
                  className={[
                    "w-16 h-16 text-center text-2xl font-bold rounded-2xl border-2 outline-none transition-fast bg-white",
                    d ? "border-river text-ink" : "border-ink-200 text-ink-300",
                    "focus:border-river focus:ring-2 focus:ring-river/20",
                  ].join(" ")}
                  aria-label={`Code digit ${i + 1} of 4`}
                />
              ))}
            </div>
            <button
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
              disabled={!codeComplete}
            >
              Confirm delivery
            </button>
          </div>

          {/* Load details */}
          <div className="card p-5">
            <h2 className="text-lg font-bold text-ink mb-4">Load details</h2>
            <div className="space-y-3">
              {[
                { Icon: Package, label: "Sand", value: DELIVERY.sand },
                { Icon: Truck,   label: "Truck", value: DELIVERY.truck },
                { Icon: Clock,   label: "Slot",  value: DELIVERY.slot },
              ].map((r) => (
                <div key={r.label} className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <r.Icon size={16} className="text-ink-400" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-400">{r.label}</p>
                    <p className="text-sm font-semibold text-ink">{r.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Problem */}
          <div className="card p-4 flex items-center justify-between cursor-pointer hover:shadow-card-hover transition-all">
            <p className="text-base font-medium text-ink">Problem with this delivery?</p>
            <ChevronRight size={16} className="text-ink-300" />
          </div>

        </div>
      </main>
    </div>
  );
}
