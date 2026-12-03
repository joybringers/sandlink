import type { Metadata } from "next";
import Link from "next/link";
import {
  Package, ArrowRight, ArrowLeft,
  CheckCircle2, MapPin, Clock, Info
} from "lucide-react";

export const metadata: Metadata = { title: "Become a seller" };

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

const STEPS = [
  { n: 1, label: "Your details" },
  { n: 2, label: "Coverage" },
  { n: 3, label: "Documents" },
];

export default function SellerRegisterPage() {
  const currentStep = 1;

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Become a seller</h1>
          </div>
        </div>
      </header>

      {/* Step progress */}
      <div className="bg-white border-b border-ink-100 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto flex items-center gap-0">
          {STEPS.map((s, i) => (
            <div key={s.n} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-fast ${
                    s.n < currentStep
                      ? "bg-river text-white"
                      : s.n === currentStep
                      ? "bg-river text-white ring-4 ring-river-100"
                      : "bg-ink-100 text-ink-400"
                  }`}
                >
                  {s.n < currentStep ? <CheckCircle2 size={16} /> : s.n}
                </div>
                <span className={`text-xs font-semibold ${s.n === currentStep ? "text-river" : "text-ink-400"}`}>
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-px mx-2 mt-[-12px] ${s.n < currentStep ? "bg-river" : "bg-ink-200"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <main className="flex-1 px-4 py-4 pb-28">
        <div className="page-wrapper max-w-sm mx-auto space-y-4">

          {/* What you need notice */}
          <div className="flex items-start gap-2.5 px-3 py-2.5 rounded-xl bg-river-50 border border-river-100">
            <Info size={13} className="text-river flex-shrink-0 mt-0.5" />
            <p className="text-xs text-ink-600">
              You will need a valid NIN or national ID, CAC registration (if applicable), a photo of your sand site, and your bank details for payouts.
            </p>
          </div>

          {/* Step 1: Business details */}
          <section>
            <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">Business details</h2>
            <div className="space-y-3">
              <div>
                <label htmlFor="bizName" className="input-label">Business name</label>
                <input id="bizName" type="text" placeholder="e.g. Obinna Sand Supplies" className="input" />
              </div>
              <div>
                <label htmlFor="ownerName" className="input-label">Owner / contact name</label>
                <input id="ownerName" type="text" placeholder="Your full name" className="input" />
              </div>
              <div>
                <label htmlFor="phone" className="input-label">Phone number</label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center px-3 bg-white border border-ink-200 rounded-[0.625rem] text-sm font-semibold text-ink flex-shrink-0 select-none h-11">
                    +234
                  </div>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="tel"
                    placeholder="800 000 0000"
                    className="input flex-1"
                  />
                </div>
              </div>
              <div>
                <label className="input-label">Sand types you sell</label>
                <div className="space-y-1.5 mt-1">
                  {[
                    { value: "sharp",   label: "Sharp Sand",   igbo: "Nkume Oji" },
                    { value: "plaster", label: "Plaster Sand", igbo: "Nkume Ede" },
                    { value: "filling", label: "Filling Sand", igbo: "Nkume Olu" },
                  ].map((t) => (
                    <label
                      key={t.value}
                      className="flex items-center gap-2.5 px-3 py-2 bg-white rounded-lg border border-ink-100 cursor-pointer hover:border-river hover:bg-river-50/30 transition-fast"
                    >
                      <input type="checkbox" value={t.value} className="w-3.5 h-3.5 accent-river flex-shrink-0" />
                      <span className="text-sm font-semibold text-ink">{t.label}</span>
                      <span className="text-xs text-ink-400 ml-1">{t.igbo}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Delivery coverage preview */}
          <section>
            <div className="flex items-center gap-1.5 mb-1.5">
              <MapPin size={13} className="text-river" />
              <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider">Delivery coverage</h2>
              <span className="text-xs text-ink-400">(change later)</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {LGAS.slice(0, 6).map((lga) => (
                <label
                  key={lga}
                  className="flex items-center gap-2 px-2.5 py-2 bg-white rounded-lg border border-ink-100 cursor-pointer hover:border-river hover:bg-river-50/30 transition-fast"
                >
                  <input type="checkbox" name="lgas" value={lga} className="w-3.5 h-3.5 accent-river flex-shrink-0" />
                  <span className="text-xs font-semibold text-ink">{lga}</span>
                </label>
              ))}
              <button className="col-span-2 h-9 border border-dashed border-ink-300 rounded-lg text-xs text-ink-500 hover:border-river hover:text-river transition-fast">
                Show all 13 LGAs
              </button>
            </div>
          </section>

          {/* Operating hours */}
          <section>
            <div className="flex items-center gap-1.5 mb-1.5">
              <Clock size={13} className="text-river" />
              <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider">Accept orders until</h2>
            </div>
            <select className="input text-ink bg-white">
              {["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00"].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <p className="text-xs text-ink-400 mt-1">Deliveries run 08:00 – 17:00 daily.</p>
          </section>

        </div>
      </main>

      {/* Sticky footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto">
          <button className="btn-primary w-full">
            Continue to coverage
            <ArrowRight size={18} className="ml-auto" />
          </button>
          <p className="text-center text-xs text-ink-400 mt-3">
            Already registered?{" "}
            <Link href="/seller/sign-in" className="text-river font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>

    </div>
  );
}
