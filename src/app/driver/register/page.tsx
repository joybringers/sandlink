import type { Metadata } from "next";
import Link from "next/link";
import {
  Truck, ArrowRight, ArrowLeft,
  CheckCircle2, Info, Car
} from "lucide-react";

export const metadata: Metadata = { title: "Drive for SandLink" };

const STEPS = [
  { n: 1, label: "Your details" },
  { n: 2, label: "Vehicle" },
  { n: 3, label: "Documents" },
];

const TRUCK_TYPES = [
  { value: "5t",  label: "5-tonne truck",  sub: "Carries 1 load (5T)" },
  { value: "10t", label: "10-tonne truck", sub: "Carries 1 load (10T)" },
];

export default function DriverRegisterPage() {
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
            <h1 className="text-base font-bold text-ink">Drive for SandLink</h1>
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

      {/* Earning potential banner */}
      <div className="bg-river px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto flex items-center gap-3">
          <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center flex-shrink-0">
            <Truck size={18} className="text-white" />
          </div>
          <div>
            <p className="text-white text-sm font-bold">Earn delivering sand</p>
            <p className="text-river-100 text-xs mt-0.5">
              Drivers earn ₦1,400 per 5T load · ₦2,800 per 10T load
            </p>
          </div>
        </div>
      </div>

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          {/* Requirements notice */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
            <Info size={14} className="text-river flex-shrink-0 mt-0.5" />
            <p className="text-xs text-ink-600 leading-relaxed">
              You will need a valid driver’s licence, vehicle registration documents, and a recent passport photograph to complete registration.
            </p>
          </div>

          {/* Personal details */}
          <section>
            <h2 className="text-base font-bold text-ink mb-4">Personal details</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="fullName" className="input-label">Full name</label>
                <input id="fullName" type="text" placeholder="As on your licence" className="input" />
              </div>
              <div>
                <label htmlFor="phone" className="input-label">Phone number</label>
                <div className="flex items-stretch gap-2">
                  <div className="flex items-center gap-1.5 h-13 px-4 bg-white border border-ink-200 rounded-2xl text-sm font-semibold text-ink flex-shrink-0 select-none">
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
                <label htmlFor="lga" className="input-label">Your home LGA</label>
                <select id="lga" className="input text-ink bg-white">
                  <option value="">Select LGA&hellip;</option>
                  {["Abakaliki","Ebonyi","Izzi","Ezza North","Ezza South","Ikwo","Ishielu"].map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Truck type */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Car size={14} className="text-river" />
              <h2 className="text-sm font-bold text-ink">Truck type</h2>
            </div>
            <div className="space-y-2">
              {TRUCK_TYPES.map((t) => (
                <label
                  key={t.value}
                  className="flex items-center gap-3 p-4 bg-white rounded-xl border border-ink-100 cursor-pointer hover:border-river hover:bg-river-50/30 transition-fast"
                >
                  <input type="radio" name="truckType" value={t.value} className="w-4 h-4 accent-river flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-ink">{t.label}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{t.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* Plate number */}
          <section>
            <label htmlFor="plate" className="input-label">Vehicle plate number</label>
            <input
              id="plate"
              type="text"
              placeholder="e.g. KLA 123 EBY"
              className="input uppercase"
            />
          </section>

        </div>
      </main>

      {/* Sticky footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto">
          <button className="btn-primary w-full">
            Continue to vehicle docs
            <ArrowRight size={18} className="ml-auto" />
          </button>
          <p className="text-center text-xs text-ink-400 mt-3">
            Already registered?{" "}
            <Link href="/driver/sign-in" className="text-river font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>

    </div>
  );
}
