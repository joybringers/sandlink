"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Phone, Truck, Upload, CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

const BENEFITS = [
  "Earn per delivery \u2014 paid weekly",
  "Choose your own working days",
  "Free onboarding and training",
  "Dedicated operations support line",
];

const DOC_LIST = [
  { id: "d1", label: "Government-issued ID", hint: "NIN card, voter\u2019s card, passport or driver\u2019s licence" },
  { id: "d2", label: "Vehicle registration document", hint: "Current road-worthiness certificate" },
  { id: "d3", label: "Driver\u2019s licence", hint: "Must cover commercial vehicles" },
];

export default function DriverSignUpPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [lga, setLga] = useState("");
  const [plate, setPlate] = useState("");
  const [truckType, setTruckType] = useState("");
  const [truckYear, setTruckYear] = useState("");
  const [docs, setDocs] = useState<Record<string, string>>({});
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const allDocsUploaded = DOC_LIST.every((d) => docs[d.id]);
  const isValid =
    fullName.trim().length > 1 &&
    phone.replace(/\D/g, "").length >= 10 &&
    lga !== "" &&
    plate.trim().length >= 5 &&
    truckType !== "" &&
    truckYear.length === 4 &&
    allDocsUploaded &&
    agreed;

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4 text-center">
        <div className="w-16 h-16 bg-river/10 rounded-full flex items-center justify-center mb-5">
          <CheckCircle2 size={32} className="text-river" />
        </div>
        <h1 className="text-xl font-bold text-ink mb-2">Application submitted</h1>
        <p className="text-sm text-ink-500 mb-1">Your reference number is:</p>
        <p className="text-base font-black text-river mb-5">
          DRV-2026-{Math.floor(10000 + Math.random() * 90000)}
        </p>
        <p className="text-xs text-ink-400 max-w-xs leading-relaxed mb-7">
          We review applications within 24 hours and will call you on the number you provided once approved.
        </p>
        <Link href="/driver/sign-in" className="btn-primary inline-flex">
          Go to driver sign in
          <ArrowRight size={16} className="ml-auto" />
        </Link>
      </div>
    );
  }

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
        <div className="page-wrapper mx-auto space-y-7">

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

          {/* Personal details */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-5">Personal details</h2>
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="input-label">Full name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="As on your ID"
                  className="input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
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
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="lga" className="input-label">Operating LGA</label>
                <select
                  id="lga"
                  className="input text-ink bg-white"
                  value={lga}
                  onChange={(e) => setLga(e.target.value)}
                >
                  <option value="">Choose LGA&hellip;</option>
                  {LGAS.map((l) => <option key={l}>{l}</option>)}
                </select>
                <p className="text-xs text-ink-400 mt-2">
                  You can cover multiple LGAs but choose your main one here.
                </p>
              </div>
            </div>
          </section>

          {/* Truck details */}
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
                  value={plate}
                  onChange={(e) => setPlate(e.target.value.toUpperCase())}
                />
              </div>
              <div>
                <label htmlFor="truck-type" className="input-label">Truck type</label>
                <select
                  id="truck-type"
                  className="input text-ink bg-white"
                  value={truckType}
                  onChange={(e) => setTruckType(e.target.value)}
                >
                  <option value="">Choose&hellip;</option>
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
                  value={truckYear}
                  onChange={(e) => setTruckYear(e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Documents */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-2">Documents</h2>
            <p className="text-sm text-ink-500 mb-5">
              Upload clear photos of each document. All must be current and valid.
            </p>
            <div className="space-y-4">
              {DOC_LIST.map((d) => (
                <div key={d.id}>
                  <p className="input-label">{d.label}</p>
                  <p className="text-xs text-ink-400 mb-2">{d.hint}</p>
                  <label
                    htmlFor={`file-${d.id}`}
                    className={`flex items-center gap-3 border-2 border-dashed rounded-2xl px-4 py-4 cursor-pointer transition-fast ${
                      docs[d.id] ? "border-river bg-river-50/30" : "border-ink-200 hover:bg-ink-50"
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${docs[d.id] ? "bg-river text-white" : "bg-ink-50 text-ink-400"}`}>
                      {docs[d.id] ? <CheckCircle2 size={16} /> : <Upload size={16} />}
                    </div>
                    <span className={`text-sm flex-1 truncate ${docs[d.id] ? "font-semibold text-river" : "text-ink-500"}`}>
                      {docs[d.id] ?? "Upload photo or PDF"}
                    </span>
                    <input
                      id={`file-${d.id}`}
                      type="file"
                      accept="image/*,.pdf"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setDocs((prev) => ({ ...prev, [d.id]: file.name }));
                      }}
                    />
                  </label>
                </div>
              ))}
            </div>
          </section>

          {/* Agreement */}
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="w-5 h-5 mt-0.5 accent-river flex-shrink-0"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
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
        <div className="page-wrapper mx-auto">
          <button
            className="btn-primary w-full"
            disabled={!isValid}
            onClick={() => setSubmitted(true)}
          >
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