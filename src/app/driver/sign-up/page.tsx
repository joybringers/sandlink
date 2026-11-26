import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, Phone, Truck,
  Upload, CheckCircle2
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Driver registration" };

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

const STEPS = ["Personal details", "Truck details", "Documents"];

const BENEFITS = [
  "Earn per delivery — paid weekly",
  "Choose your own working days",
  "Free onboarding and training",
  "Dedicated operations support line",
];

export default function DriverSignUpPage() {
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
            Home
          </Link>
          <div className="flex justify-center flex-1">
            <Logo variant="dark" size="sm" />
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-36">
        <div className="page-wrapper max-w-sm mx-auto space-y-7">

          {/* Intro */}
          <div>
            <div className="w-12 h-12 bg-river-50 rounded-2xl flex items-center justify-center mb-4">
              <Truck size={24} className="text-river" />
            </div>
            <h1 className="text-2xl font-bold text-ink">Drive for SandLink</h1>
            <p className="text-ink-500 mt-2 leading-relaxed">
              Deliver sand across Ebonyi State and earn on your own schedule.
            </p>
          </div>

          {/* Benefits */}
          <div className="card p-5">
            <div className="space-y-3">
              {BENEFITS.map((b) => (
                <div key={b} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-river flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-ink-700">{b}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  i === 0 ? "bg-river text-white" : "bg-ink-100 text-ink-400"
                }`}>
                  {i + 1}
                </div>
                <span className={`text-xs font-medium truncate ${i === 0 ? "text-river" : "text-ink-300"}`}>
                  {s}
                </span>
                {i < STEPS.length - 1 && <div className="flex-1 h-px bg-ink-100 mx-1" />}
              </div>
            ))}
          </div>

          {/* Step 1 — Personal details */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-5">Personal details</h2>
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="input-label">Full name</label>
                <input id="name" type="text" placeholder="As on your ID" className="input" />
              </div>

              <div>
                <label htmlFor="phone" className="input-label">
                  <span className="flex items-center gap-1.5">
                    <Phone size={14} className="text-ink-400" />
                    Phone number
                  </span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-600 font-semibold text-lg select-none">
                    +234
                  </span>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="tel"
                    placeholder="80X XXX XXXX"
                    className="input pl-16"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lga" className="input-label">Operating LGA</label>
                <select id="lga" className="input text-ink bg-white" defaultValue="">
                  <option value="" disabled>Choose LGA&hellip;</option>
                  {LGAS.map((l) => <option key={l}>{l}</option>)}
                </select>
                <p className="text-xs text-ink-400 mt-2">
                  You can cover multiple LGAs but choose your main one here.
                </p>
              </div>
            </div>
          </section>

          {/* Step 2 — Truck details */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-5">Truck details</h2>
            <div className="space-y-5">
              <div>
                <label htmlFor="plate" className="input-label">Plate number</label>
                <input
                  id="plate"
                  type="text"
                  placeholder="e.g. BID 342 EF"
                  className="input uppercase"
                />
              </div>

              <div>
                <label htmlFor="truck-type" className="input-label">Truck type</label>
                <select id="truck-type" className="input text-ink bg-white" defaultValue="">
                  <option value="" disabled>Choose&hellip;</option>
                  <option value="5t">5-tonne flatbed</option>
                  <option value="10t">10-tonne flatbed</option>
                  <option value="10t-tipper">10-tonne tipper</option>
                </select>
              </div>

              <div>
                <label htmlFor="truck-year" className="input-label">Year of manufacture</label>
                <input
                  id="truck-year"
                  type="number"
                  inputMode="numeric"
                  placeholder="e.g. 2018"
                  min={1990}
                  max={2026}
                  className="input"
                />
              </div>
            </div>
          </section>

          {/* Step 3 — Documents */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-2">Documents</h2>
            <p className="text-sm text-ink-500 mb-5">
              Upload clear photos of each document. All must be current and valid.
            </p>
            <div className="space-y-4">
              {[
                { id: "d1", label: "Government-issued ID", hint: "NIN card, voter’s card, passport or driver’s licence" },
                { id: "d2", label: "Vehicle registration document", hint: "Current road-worthiness certificate" },
                { id: "d3", label: "Driver’s licence", hint: "Must cover commercial vehicles" },
              ].map((d) => (
                <div key={d.id}>
                  <p className="input-label">{d.label}</p>
                  <p className="text-xs text-ink-400 mb-2">{d.hint}</p>
                  <label
                    htmlFor={d.id}
                    className="flex items-center gap-3 border-2 border-dashed border-ink-200 rounded-2xl px-4 py-4 cursor-pointer hover:bg-ink-50 transition-fast"
                  >
                    <Upload size={18} className="text-ink-400 flex-shrink-0" />
                    <span className="text-sm text-ink-500">Upload photo or PDF</span>
                    <input id={d.id} type="file" accept="image/*,.pdf" className="sr-only" />
                  </label>
                </div>
              ))}
            </div>
          </section>

          {/* Agreement */}
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" className="w-5 h-5 mt-0.5 accent-river flex-shrink-0" />
            <span className="text-sm text-ink-600 leading-relaxed">
              I confirm that all information and documents I have provided are accurate and genuine.
              I have read and agree to the{" "}
              <Link href="/terms" className="text-river font-semibold hover:underline">
                driver terms
              </Link>
              .
            </span>
          </label>

        </div>
      </main>

      {/* Sticky CTA */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-6 pt-4"
        style={{ background: "linear-gradient(to top, rgba(251,246,236,1) 0%, rgba(251,246,236,0) 100%)" }}
      >
        <div className="page-wrapper max-w-sm mx-auto">
          <button className="btn-primary w-full">
            Submit application
            <ArrowRight size={20} />
          </button>
          <p className="text-xs text-ink-400 text-center mt-2">
            We review applications within 24 hours and will call you on the number provided.
          </p>
        </div>
      </div>

    </div>
  );
}
