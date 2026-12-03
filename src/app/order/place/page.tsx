"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mountain, Waves, Layers, Shield, Info } from "lucide-react";

type SandType = "sharp" | "plaster" | "filling";
type Step = 1 | 2 | 3;

const SANDS: { type: SandType; label: string; igbo: string; Icon: typeof Mountain; p5t: number; p10t: number }[] = [
  { type: "sharp",   label: "Sharp Sand",   igbo: "Nkume Oji", Icon: Mountain, p5t: 21000, p10t: 36000 },
  { type: "plaster", label: "Plaster Sand", igbo: "Nkume Ede", Icon: Waves,    p5t: 18000, p10t: 31000 },
  { type: "filling", label: "Filling Sand", igbo: "Nkume Olu", Icon: Layers,   p5t: 14000, p10t: 24000 },
];

const LGAS = [
  "Abakaliki","Afikpo North","Afikpo South","Ebonyi",
  "Ezza North","Ezza South","Ikwo","Ishielu","Ivo",
  "Izzi","Ohaukwu","Ohaozara","Onicha",
];

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

export default function PlaceOrderPage() {
  const [step, setStep]       = useState<Step>(1);
  const [sand, setSand]       = useState<SandType | null>(null);
  const [loads5t, setLoads5t] = useState(0);
  const [loads10t, setLoads10t] = useState(0);
  const [slot, setSlot]       = useState("AM");
  const [lga, setLga]         = useState("");
  const [street, setStreet]   = useState("");
  const [landmark, setLandmark] = useState("");

  const chosen = SANDS.find((s) => s.type === sand);
  const total  = (loads5t * (chosen?.p5t ?? 0)) + (loads10t * (chosen?.p10t ?? 0));
  const totalLoads = loads5t + loads10t;

  const step1Ok = !!sand && totalLoads > 0;
  const step2Ok = !!lga && street.trim().length > 2;

  const STEPS = ["Sand & quantity", "Delivery details", "Review"];

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          {step === 1 ? (
            <Link href="/order" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
              <ArrowLeft size={20} />
            </Link>
          ) : (
            <button onClick={() => setStep((s) => (s - 1) as Step)} className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
              <ArrowLeft size={20} />
            </button>
          )}
          <div className="flex-1">
            <p className="text-xs text-ink-400">Step {step} of 3</p>
            <h1 className="text-sm font-bold text-ink leading-tight">{STEPS[step - 1]}</h1>
          </div>
          {/* Step dots */}
          <div className="flex items-center gap-1.5">
            {([1, 2, 3] as Step[]).map((n) => (
              <div key={n} className={`rounded-full transition-fast ${n === step ? "w-6 h-2 bg-river" : n < step ? "w-2 h-2 bg-river" : "w-2 h-2 bg-ink-200"}`} />
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-4 pb-28">
        <div className="page-wrapper max-w-sm mx-auto">

          {/* ---- STEP 1 ---- */}
          {step === 1 && (
            <div className="space-y-4">
              <section>
                <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">Sand type</h2>
                <div className="space-y-1.5">
                  {SANDS.map(({ type, label, igbo, Icon, p5t, p10t }) => (
                    <button
                      key={type}
                      onClick={() => setSand(type)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border-2 transition-fast ${sand === type ? "border-river bg-river-50" : "border-ink-100 bg-white hover:border-river-200"}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${sand === type ? "bg-river" : "bg-river-50"}`}>
                          <Icon size={15} className={sand === type ? "text-white" : "text-river"} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-ink leading-tight">{label} <span className="font-normal text-ink-400 text-xs">({igbo})</span></p>
                          <p className="text-xs text-ink-400">{fmt(p5t)} / 5T &nbsp;·&nbsp; {fmt(p10t)} / 10T</p>
                        </div>
                        <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${sand === type ? "border-river" : "border-ink-200"}`}>
                          {sand === type && <div className="w-2 h-2 rounded-full bg-river" />}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {sand && (
                <section>
                  <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">How many loads?</h2>
                  <div className="space-y-2">
                    {([["5-tonne loads", loads5t, setLoads5t, chosen!.p5t], ["10-tonne loads", loads10t, setLoads10t, chosen!.p10t]] as [string, number, (n: number) => void, number][]).map(([label, val, set, price]) => (
                      <div key={label} className="bg-white border border-ink-100 rounded-xl px-3 py-2.5 flex items-center gap-3">
                        <div className="flex-1">
                          <p className="text-sm font-bold text-ink">{label}</p>
                          <p className="text-xs text-ink-400">{fmt(price)} each</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => set(Math.max(0, val - 1))} className="w-8 h-8 rounded-lg border border-ink-200 flex items-center justify-center text-base font-bold text-ink-400 hover:border-river hover:text-river transition-fast">-</button>
                          <span className="w-5 text-center text-sm font-black text-ink">{val}</span>
                          <button onClick={() => set(Math.min(10, val + 1))} className="w-8 h-8 rounded-lg border border-ink-200 flex items-center justify-center text-base font-bold text-ink-400 hover:border-river hover:text-river transition-fast">+</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {totalLoads > 0 && (
                <section>
                  <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">Delivery slot</h2>
                  <div className="grid grid-cols-2 gap-2">
                    {["AM", "PM"].map((s) => (
                      <button key={s} onClick={() => setSlot(s)} className={`h-10 rounded-xl border-2 text-sm font-bold transition-fast ${slot === s ? "border-river bg-river text-white" : "border-ink-100 bg-white text-ink hover:border-river"}`}>
                        {s === "AM" ? "Morning" : "Afternoon"}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-ink-400 mt-1.5">Next business day · 08:00–17:00</p>
                </section>
              )}
            </div>
          )}

          {/* ---- STEP 2 ---- */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <label className="input-label">Delivery LGA</label>
                <select value={lga} onChange={(e) => setLga(e.target.value)} className="input text-ink bg-white">
                  <option value="">Select LGA</option>
                  {LGAS.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="input-label">Street / area</label>
                <input type="text" value={street} onChange={(e) => setStreet(e.target.value)} placeholder="e.g. 14 Station Rd, GRA" className="input" />
              </div>
              <div>
                <label className="input-label">Landmark <span className="text-ink-400 font-normal">(optional)</span></label>
                <input type="text" value={landmark} onChange={(e) => setLandmark(e.target.value)} placeholder="e.g. Opposite First Bank" className="input" />
              </div>
            </div>
          )}

          {/* ---- STEP 3 ---- */}
          {step === 3 && chosen && (
            <div className="space-y-5">
              <div className="card p-5 space-y-3">
                <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider">Order summary</p>
                <div className="flex justify-between text-sm"><span className="text-ink-400">Sand type</span><span className="font-semibold text-ink">{chosen.label}</span></div>
                {loads5t > 0 && <div className="flex justify-between text-sm"><span className="text-ink-400">5T loads × {loads5t}</span><span className="font-semibold text-ink">{fmt(loads5t * chosen.p5t)}</span></div>}
                {loads10t > 0 && <div className="flex justify-between text-sm"><span className="text-ink-400">10T loads × {loads10t}</span><span className="font-semibold text-ink">{fmt(loads10t * chosen.p10t)}</span></div>}
                <div className="flex justify-between text-sm"><span className="text-ink-400">Delivery slot</span><span className="font-semibold text-ink">{slot}</span></div>
                <div className="flex justify-between text-sm"><span className="text-ink-400">Delivery LGA</span><span className="font-semibold text-ink">{lga}</span></div>
                <div className="pt-3 border-t border-ink-100 flex justify-between items-center">
                  <span className="text-sm font-semibold text-ink">Total</span>
                  <span className="text-xl font-black text-river">{fmt(total)}</span>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
                <Shield size={14} className="text-river flex-shrink-0 mt-0.5" />
                <p className="text-xs text-ink-600 leading-relaxed">
                  Your payment is held in escrow by SandLink. It is only released to the seller after you confirm delivery with your 4-digit SMS code.
                </p>
              </div>
            </div>
          )}

        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto">
          {step < 3 ? (
            <button
              className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
              disabled={step === 1 ? !step1Ok : !step2Ok}
              onClick={() => setStep((s) => (s + 1) as Step)}
            >
              Continue
              <ArrowRight size={18} className="ml-auto" />
            </button>
          ) : (
            <Link href="/order/confirm" className="btn-primary w-full inline-flex">
              Confirm and pay {fmt(total)}
              <ArrowRight size={18} className="ml-auto" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
