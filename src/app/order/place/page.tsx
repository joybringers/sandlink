"use client";

export const dynamic = "force-dynamic";


import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mountain, Waves, Layers, Shield, Loader2, AlertCircle } from "lucide-react";

type SandType = "sharp" | "plaster" | "filling";
type Step = 1 | 2 | 3;

const SAND_META = {
  SHARP:   { type: "sharp"   as SandType, label: "Sharp Sand",   igbo: "Nkume Oji", Icon: Mountain },
  PLASTER: { type: "plaster" as SandType, label: "Plaster Sand", igbo: "Nkume Ede", Icon: Waves    },
  FILLING: { type: "filling" as SandType, label: "Filling Sand", igbo: "Nkume Olu", Icon: Layers   },
};

const LGAS = [
  "Abakaliki","Afikpo North","Afikpo South","Ebonyi",
  "Ezza North","Ezza South","Ikwo","Ishielu","Ivo",
  "Izzi","Ohaukwu","Ohaozara","Onicha",
];

function fmt(n: number) { return "â‚¦" + n.toLocaleString("en-NG"); }

function PlaceOrderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const listingId = searchParams.get("listingId");

  const [step, setStep] = useState<Step>(1);
  const [loads5t, setLoads5t]   = useState(0);
  const [loads10t, setLoads10t] = useState(0);
  const [lga, setLga]           = useState("");
  const [street, setStreet]     = useState("");
  const [landmark, setLandmark] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]           = useState("");

  const [listing, setListing] = useState<{
    id: string; sandType: string; price5t: number; price10t: number;
    seller: { businessName: string };
  } | null>(null);
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    if (!listingId) return;
    fetch(`/api/listings/${listingId}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.listing) setListing(d.listing);
        else setFetchError("Listing not found.");
      })
      .catch(() => setFetchError("Failed to load listing."));
  }, [listingId]);

  if (!listingId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-4">
        <div className="text-center space-y-3">
          <p className="text-sm font-semibold text-ink">No listing selected.</p>
          <Link href="/" className="btn-primary inline-flex">Browse listings</Link>
        </div>
      </div>
    );
  }

  if (!listing && !fetchError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <Loader2 size={28} className="animate-spin text-river" />
      </div>
    );
  }

  if (fetchError || !listing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-4">
        <div className="text-center space-y-3">
          <p className="text-sm text-danger">{fetchError}</p>
          <Link href="/" className="btn-primary inline-flex">Browse listings</Link>
        </div>
      </div>
    );
  }

  const meta = SAND_META[listing.sandType as keyof typeof SAND_META];
  const p5t  = Number(listing.price5t);
  const p10t = Number(listing.price10t);
  const total5t  = loads5t  * p5t;
  const total10t = loads10t * p10t;
  const total = total5t + total10t;
  const totalLoads = loads5t + loads10t;
  const Icon = meta?.Icon ?? Mountain;

  const step1Ok = totalLoads > 0;
  const step2Ok = !!lga && street.trim().length > 2;

  const STEPS = ["Sand & quantity", "Delivery details", "Review"];

  async function handlePay() {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listingId,
          loads5t,
          loads10t,
          deliveryLga: lga,
          deliveryAddress: `${street}${landmark ? ", " + landmark : ""}`,
          deliveryNotes: "",
        }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Failed to place order"); setSubmitting(false); return; }
      window.location.href = data.paystackUrl;
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          {step === 1 ? (
            <Link href={`/order/listing/${listingId}`} className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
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
          <div className="flex items-center gap-1.5">
            {([1, 2, 3] as Step[]).map((n) => (
              <div key={n} className={`rounded-full transition-fast ${n === step ? "w-6 h-2 bg-river" : n < step ? "w-2 h-2 bg-river" : "w-2 h-2 bg-ink-200"}`} />
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-4 pb-28">
        <div className="page-wrapper mx-auto">

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-4">
              <section>
                <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">From</h2>
                <div className="bg-white border border-ink-100 rounded-xl px-4 py-3">
                  <p className="text-sm font-bold text-ink">{listing.seller.businessName}</p>
                </div>
              </section>

              <section>
                <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">Sand type</h2>
                <div className="bg-white border-2 border-river rounded-xl px-3 py-2.5 bg-river-50">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-river">
                      <Icon size={15} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-ink leading-tight">{meta?.label} <span className="font-normal text-ink-400 text-xs">({meta?.igbo})</span></p>
                      <p className="text-xs text-ink-400">{fmt(p5t)} / 5T &nbsp;&middot;&nbsp; {fmt(p10t)} / 10T</p>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">How many loads?</h2>
                <div className="space-y-2">
                  {([["5-tonne loads", loads5t, setLoads5t, p5t], ["10-tonne loads", loads10t, setLoads10t, p10t]] as [string, number, (n: number) => void, number][]).map(([label, val, set, price]) => (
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
            </div>
          )}

          {/* STEP 2 */}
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

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-5">
              {error && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-danger-50 border border-danger-100">
                  <AlertCircle size={14} className="text-danger flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-danger">{error}</p>
                </div>
              )}
              <div className="card p-5 space-y-3">
                <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider">Order summary</p>
                <div className="flex justify-between text-sm"><span className="text-ink-400">Sand type</span><span className="font-semibold text-ink">{meta?.label}</span></div>
                <div className="flex justify-between text-sm"><span className="text-ink-400">Seller</span><span className="font-semibold text-ink">{listing.seller.businessName}</span></div>
                {loads5t  > 0 && <div className="flex justify-between text-sm"><span className="text-ink-400">5T loads &times; {loads5t}</span><span className="font-semibold text-ink">{fmt(total5t)}</span></div>}
                {loads10t > 0 && <div className="flex justify-between text-sm"><span className="text-ink-400">10T loads &times; {loads10t}</span><span className="font-semibold text-ink">{fmt(total10t)}</span></div>}
                <div className="flex justify-between text-sm"><span className="text-ink-400">Delivery LGA</span><span className="font-semibold text-ink">{lga}</span></div>
                <div className="flex justify-between text-sm"><span className="text-ink-400">Address</span><span className="font-semibold text-ink text-right max-w-[55%]">{street}{landmark && `, ${landmark}`}</span></div>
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
        <div className="page-wrapper mx-auto">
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
            <button
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={submitting}
              onClick={handlePay}
            >
              {submitting ? (
                <><Loader2 size={16} className="animate-spin" /> Processing&hellip;</>
              ) : (
                <>Pay {fmt(total)} via Paystack <ArrowRight size={18} className="ml-auto" /></>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PlaceOrderPage() {
  return (
    <Suspense>
      <PlaceOrderContent />
    </Suspense>
  );
}
