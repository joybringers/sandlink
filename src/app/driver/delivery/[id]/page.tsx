"use client";

export const dynamic = "force-dynamic";


import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Truck, MapPin, Package, CheckCircle2, ArrowRight, Phone, Loader2 } from "lucide-react";

function fmt(n: number) { return "â‚¦" + n.toLocaleString("en-NG"); }

type DeliveryData = {
  id: string;
  status: string;
  driverFee: number;
  order: {
    reference: string;
    deliveryAddress: string;
    deliveryLga: string;
    deliveryLandmark?: string;
    buyer: { phone: string };
    items: { listing: { sandType: string; seller: { businessName: string; phone: string; lga: string } }; loadType: string; quantity: number }[];
  };
};

function sandLabel(d: DeliveryData): string {
  if (!d.order.items?.length) return "â€”";
  const type = d.order.items[0]?.listing?.sandType ?? "";
  const labels: Record<string, string> = { SHARP: "Sharp Sand", PLASTER: "Plaster Sand", FILLING: "Filling Sand" };
  const loads = d.order.items.map((i) => `${i.quantity}Ã—${i.loadType}`).join(" + ");
  return `${labels[type] ?? type} Â· ${loads}`;
}

export default function DriverDeliveryPage() {
  const { id } = useParams<{ id: string }>();
  const [delivery, setDelivery]   = useState<DeliveryData | null>(null);
  const [loading, setLoading]     = useState(true);
  const [code, setCode]           = useState(["", "", "", ""]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]         = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [earnings, setEarnings]   = useState(0);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    fetch(`/api/driver/deliveries/${id}`)
      .then((r) => r.json())
      .then((d) => { if (d.delivery) setDelivery(d.delivery); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => { if (!loading && delivery?.status === "ASSIGNED") inputs.current[0]?.focus(); }, [loading, delivery]);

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

  async function handleConfirm() {
    if (!code.every((d) => d !== "")) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(`/api/driver/deliveries/${id}/confirm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code.join("") }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Invalid code"); setSubmitting(false); return; }
      setEarnings(data.earnings ?? 0);
      setConfirmed(true);
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  const codeComplete = code.every((d) => d !== "");

  if (confirmed) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4">
        <div className="page-wrapper mx-auto text-center space-y-5">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={40} className="text-success" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Delivery confirmed</h2>
            <p className="text-sm text-ink-500 mt-2 leading-relaxed">
              Payment of <span className="font-bold text-success">{fmt(earnings)}</span> has been released to your account.
            </p>
          </div>
          <Link href="/driver/dashboard" className="btn-primary inline-flex">Back to dashboard</Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <Loader2 size={28} className="animate-spin text-river" />
      </div>
    );
  }

  if (!delivery) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4 text-center">
        <Truck size={32} className="text-ink-200 mb-3" />
        <p className="text-sm font-semibold text-ink">Delivery not found</p>
        <Link href="/driver/dashboard" className="btn-primary mt-5 inline-flex">Back to dashboard</Link>
      </div>
    );
  }

  const seller = delivery.order.items[0]?.listing?.seller;
  const sellerPhone = seller?.phone ?? "";
  const sellerName  = seller?.businessName ?? "Seller";
  const sellerAddr  = seller ? `Quarry / ${seller.lga}` : "";
  const buyerPhone  = delivery.order.buyer?.phone ?? "";

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/driver/dashboard" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Active delivery</h1>
            <p className="text-xs text-ink-400 mt-0.5">{delivery.order.reference}</p>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-28">
        <div className="page-wrapper mx-auto space-y-5">

          {/* Route card */}
          <div className="card p-5">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-4">Route</p>
            <div className="space-y-1">
              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-river rounded-xl flex items-center justify-center flex-shrink-0">
                    <Package size={14} className="text-white" />
                  </div>
                  <div className="w-0.5 h-8 bg-ink-100 my-1" />
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-xs text-ink-400">Pickup</p>
                  <p className="text-sm font-bold text-ink">{sellerName}</p>
                  <p className="text-xs text-ink-400 mt-0.5">{sellerAddr}</p>
                  {sellerPhone && (
                    <a href={`tel:${sellerPhone}`} className="inline-flex items-center gap-1 text-xs font-semibold text-river hover:underline mt-1">
                      <Phone size={11} />Call seller
                    </a>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={14} className="text-success" />
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-xs text-ink-400">Delivery</p>
                  <p className="text-sm font-bold text-ink">{delivery.order.deliveryAddress}</p>
                  {delivery.order.deliveryLandmark && (
                    <p className="text-xs text-ink-400 mt-0.5">{delivery.order.deliveryLandmark} &middot; {delivery.order.deliveryLga}</p>
                  )}
                  {buyerPhone && (
                    <a href={`tel:${buyerPhone}`} className="inline-flex items-center gap-1 text-xs font-semibold text-river hover:underline mt-1">
                      <Phone size={11} />Call buyer
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-ink-100 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs text-ink-400">Load</p>
                <p className="text-sm font-bold text-ink">{sandLabel(delivery)}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-ink-400">Your earnings</p>
                <p className="text-base font-black text-success">{fmt(Number(delivery.driverFee))}</p>
              </div>
            </div>
          </div>

          {/* Code entry â€” shown when ASSIGNED (not yet confirmed) */}
          {["ASSIGNED", "IN_TRANSIT"].includes(delivery.status) && (
            <div className="card p-5 space-y-4">
              <div>
                <p className="text-sm font-bold text-ink">Enter delivery code</p>
                <p className="text-xs text-ink-500 mt-1 leading-relaxed">
                  Ask the buyer for the 4-digit code from their SMS and enter it here.
                </p>
              </div>
              {error && <p className="text-xs text-danger font-semibold">{error}</p>}
              <div className="flex justify-center gap-3" onPaste={handlePaste}>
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
                      "w-14 h-14 text-center text-xl font-black rounded-2xl border-2 outline-none transition-fast bg-white",
                      d ? "border-river text-river" : "border-ink-200 text-ink-300",
                      "focus:border-river focus:ring-2 focus:ring-river/20",
                    ].join(" ")}
                    aria-label={`Code digit ${i + 1} of 4`}
                  />
                ))}
              </div>
              <button
                className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed"
                disabled={!codeComplete || submitting}
                onClick={handleConfirm}
              >
                {submitting ? <><Loader2 size={16} className="animate-spin" /> Confirming&hellip;</> : <>Confirm and release payment <ArrowRight size={16} className="ml-auto" /></>}
              </button>
            </div>
          )}

          {delivery.status === "DELIVERED" && (
            <div className="card p-5 flex items-center gap-3">
              <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <CheckCircle2 size={18} className="text-success" />
              </div>
              <div>
                <p className="text-sm font-bold text-ink">Delivery completed</p>
                <p className="text-xs text-ink-400 mt-0.5">Payment has been released.</p>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
