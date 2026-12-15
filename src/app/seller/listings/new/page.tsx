"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Mountain, Waves, Layers, Info, AlertCircle, Loader2 } from "lucide-react";

type SandType = "sharp" | "plaster" | "filling";

const LGAS = [
  "Abakaliki","Afikpo North","Afikpo South","Ebonyi",
  "Ezza North","Ezza South","Ikwo","Ishielu","Ivo",
  "Izzi","Ohaukwu","Ohaozara","Onicha",
];

const SAND_TYPES: { value: SandType; label: string; igbo: string; Icon: typeof Mountain; hint: string }[] = [
  { value: "sharp",   label: "Sharp Sand",   igbo: "Nkume Oji", Icon: Mountain, hint: "Coarse, angular — concrete and block work." },
  { value: "plaster", label: "Plaster Sand", igbo: "Nkume Ede", Icon: Waves,    hint: "Fine-grained — plastering and rendering." },
  { value: "filling", label: "Filling Sand", igbo: "Nkume Olu", Icon: Layers,   hint: "Soft, loose — filling and levelling." },
];

export default function NewListingPage() {
  const router = useRouter();

  const [sandType, setSandType]         = useState<SandType | "">("");
  const [price5t,  setPrice5t]          = useState("");
  const [price10t, setPrice10t]         = useState("");
  const [minLoads, setMinLoads]         = useState("1");
  const [description, setDescription]   = useState("");
  const [deliveryLgas, setDeliveryLgas] = useState<string[]>([]);
  const [submitting, setSubmitting]     = useState(false);
  const [error, setError]               = useState("");

  function toggleLga(lga: string) {
    setDeliveryLgas((prev) =>
      prev.includes(lga) ? prev.filter((l) => l !== lga) : [...prev, lga]
    );
  }

  async function handleSubmit() {
    if (!sandType || !price5t || !price10t || deliveryLgas.length === 0) {
      setError("Please fill all required fields.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/seller/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sandType, price5t, price10t, minLoads, description, deliveryLgas }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Failed to create listing"); setSubmitting(false); return; }
      router.push("/seller/listings");
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/seller/listings" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Listings</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Add listing</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-4 pb-28">
        <div className="page-wrapper mx-auto space-y-5">

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-danger-50 border border-danger-100">
              <AlertCircle size={14} className="text-danger flex-shrink-0 mt-0.5" />
              <p className="text-xs text-danger">{error}</p>
            </div>
          )}

          {/* Sand type */}
          <section>
            <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">Sand type</h2>
            <div className="space-y-1.5">
              {SAND_TYPES.map(({ value, label, igbo, Icon, hint }) => (
                <label
                  key={value}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border-2 cursor-pointer transition-fast ${
                    sandType === value ? "border-river bg-river-50" : "border-ink-100 bg-white hover:border-river-200"
                  }`}
                >
                  <input type="radio" name="sandType" value={value} checked={sandType === value} onChange={() => setSandType(value)} className="accent-river flex-shrink-0" />
                  <div className="w-8 h-8 bg-river-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={14} className="text-river" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-ink leading-tight">{label} <span className="font-normal text-ink-400 text-xs">({igbo})</span></p>
                    <p className="text-xs text-ink-400">{hint}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* Pricing */}
          <section>
            <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">Pricing</h2>
            <div className="space-y-3">
              {[
                { id: "p5t",  label: "Price per 5-tonne load",  ph: "21000", val: price5t,  set: setPrice5t  },
                { id: "p10t", label: "Price per 10-tonne load", ph: "36000", val: price10t, set: setPrice10t },
              ].map(({ id, label, ph, val, set }) => (
                <div key={id}>
                  <label htmlFor={id} className="input-label">{label}</label>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center px-3 bg-white border border-ink-200 rounded-[0.625rem] text-sm font-bold text-ink-500 flex-shrink-0 select-none h-11">{"₦"}</div>
                    <input id={id} type="number" inputMode="numeric" placeholder={ph} min={1000} step={500} value={val} onChange={(e) => set(e.target.value)} className="input flex-1" />
                  </div>
                </div>
              ))}
              <div className="flex items-start gap-2.5 px-3 py-2.5 rounded-xl bg-river-50 border border-river-100">
                <Info size={13} className="text-river flex-shrink-0 mt-0.5" />
                <p className="text-xs text-ink-600">SandLink deducts a 6% platform fee. Your payout is 94% of the price you set.</p>
              </div>
            </div>
          </section>

          {/* Minimum order */}
          <section>
            <label htmlFor="minOrder" className="input-label">Minimum order (loads)</label>
            <select id="minOrder" className="input text-ink bg-white" value={minLoads} onChange={(e) => setMinLoads(e.target.value)}>
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} load{n > 1 ? "s" : ""}</option>)}
            </select>
          </section>

          {/* LGA coverage */}
          <section>
            <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-1.5">Delivery coverage</h2>
            <p className="text-xs text-ink-400 mb-2">Select every LGA you can deliver to.</p>
            <div className="grid grid-cols-2 gap-1.5">
              {LGAS.map((lga) => (
                <label key={lga} className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border cursor-pointer transition-fast ${deliveryLgas.includes(lga) ? "border-river bg-river-50" : "bg-white border-ink-100 hover:border-river"}`}>
                  <input type="checkbox" name="lgas" value={lga} checked={deliveryLgas.includes(lga)} onChange={() => toggleLga(lga)} className="w-3.5 h-3.5 accent-river flex-shrink-0" />
                  <span className="text-xs font-semibold text-ink">{lga}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Description */}
          <section>
            <label htmlFor="desc" className="input-label">Description <span className="font-normal text-ink-400">(optional)</span></label>
            <textarea id="desc" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="input h-auto py-2.5 leading-relaxed resize-none" placeholder="Describe your sand quality, sourcing, or any other detail&hellip;" />
          </section>

        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper mx-auto flex gap-3">
          <Link href="/seller/listings" className="h-12 px-5 flex items-center justify-center border border-ink-200 text-ink-600 font-semibold rounded-2xl hover:bg-ink-50 transition-fast text-sm flex-shrink-0">Cancel</Link>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? <><Loader2 size={16} className="animate-spin" /> Saving&hellip;</> : <>Add listing <ArrowRight size={18} className="ml-auto" /></>}
          </button>
        </div>
      </div>
    </div>
  );
}
