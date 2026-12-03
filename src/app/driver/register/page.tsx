"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Truck, ArrowRight, ArrowLeft,
  CheckCircle2, Info, Car, Upload, FileText
} from "lucide-react";

const STEPS = [
  { n: 1, label: "Your details" },
  { n: 2, label: "Vehicle" },
  { n: 3, label: "Documents" },
];

const TRUCK_TYPES = [
  { value: "5t",  label: "5-tonne truck",  sub: "Carries 1 load (5T)" },
  { value: "10t", label: "10-tonne truck", sub: "Carries 1 load (10T)" },
];

const LGAS = ["Abakaliki","Ebonyi","Izzi","Ezza North","Ezza South","Ikwo","Ishielu","Ohaozara","Onicha","Ohaukwu","Ivo","Afikpo North","Afikpo South"];
const BANKS = ["Access Bank","First Bank","GTBank","Kuda Bank","Moniepoint","OPay","Palmpay","UBA","Zenith Bank"];

function StepBar({ step }: { step: number }) {
  return (
    <div className="bg-white border-b border-ink-100 px-4 py-4">
      <div className="page-wrapper mx-auto flex items-center gap-0">
        {STEPS.map((s, i) => (
          <div key={s.n} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-fast ${
                  s.n < step
                    ? "bg-river text-white"
                    : s.n === step
                    ? "bg-river text-white ring-4 ring-river-100"
                    : "bg-ink-100 text-ink-400"
                }`}
              >
                {s.n < step ? <CheckCircle2 size={16} /> : s.n}
              </div>
              <span className={`text-xs font-semibold ${s.n === step ? "text-river" : "text-ink-400"}`}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-px mx-2 mt-[-12px] ${s.n < step ? "bg-river" : "bg-ink-200"}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DriverRegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);

  // Step 1
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [lga, setLga] = useState("");
  const [truckType, setTruckType] = useState("");
  const [plate, setPlate] = useState("");

  // Step 2 — file upload placeholders
  const [licenceFile, setLicenceFile] = useState("");
  const [regFile, setRegFile] = useState("");
  const [photoFile, setPhotoFile] = useState("");

  // Step 3
  const [nin, setNin] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNum, setAccountNum] = useState("");

  const step1Valid = fullName.trim().length > 1 && phone.trim().length >= 7 && lga !== "" && truckType !== "" && plate.trim().length >= 5;
  const step2Valid = licenceFile !== "" && regFile !== "" && photoFile !== "";
  const step3Valid = nin.length >= 10 && bankName !== "" && accountNum.length === 10;

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4 text-center">
        <div className="w-16 h-16 bg-river/10 rounded-full flex items-center justify-center mb-5">
          <CheckCircle2 size={32} className="text-river" />
        </div>
        <h1 className="text-xl font-bold text-ink mb-2">Application submitted</h1>
        <p className="text-sm text-ink-500 mb-1">Your reference number is:</p>
        <p className="text-base font-black text-river mb-5">DRV-2026-{Math.floor(10000 + Math.random() * 90000)}</p>
        <p className="text-xs text-ink-400 max-w-xs leading-relaxed mb-7">
          We will review your documents within 2 business days. You will receive an SMS once your account is approved.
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
          {step === 1 ? (
            <Link
              href="/"
              className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
            >
              <ArrowLeft size={20} />
            </Link>
          ) : (
            <button
              onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
              className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Drive for SandLink</h1>
          </div>
        </div>
      </header>

      <StepBar step={step} />

      {/* Earning potential banner */}
      <div className="bg-river px-4 py-4">
        <div className="page-wrapper mx-auto flex items-center gap-3">
          <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center flex-shrink-0">
            <Truck size={18} className="text-white" />
          </div>
          <div>
            <p className="text-white text-sm font-bold">Earn delivering sand</p>
            <p className="text-river-100 text-xs mt-0.5">
              Drivers earn {'\u20A6'}1,400 per 5T load {' \u00B7 '} {'\u20A6'}2,800 per 10T load
            </p>
          </div>
        </div>
      </div>

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper mx-auto space-y-6">

          {step === 1 && (
            <>
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
                <Info size={14} className="text-river flex-shrink-0 mt-0.5" />
                <p className="text-xs text-ink-600 leading-relaxed">
                  You will need a valid driver&apos;s licence, vehicle registration documents, and a recent passport photograph to complete registration.
                </p>
              </div>

              <section>
                <h2 className="text-base font-bold text-ink mb-4">Personal details</h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="fullName" className="input-label">Full name</label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="As on your licence"
                      className="input"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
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
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="lga" className="input-label">Your home LGA</label>
                    <select
                      id="lga"
                      className="input text-ink bg-white"
                      value={lga}
                      onChange={(e) => setLga(e.target.value)}
                    >
                      <option value="">Select LGA&hellip;</option>
                      {LGAS.map((l) => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-2 mb-3">
                  <Car size={14} className="text-river" />
                  <h2 className="text-sm font-bold text-ink">Truck type</h2>
                </div>
                <div className="space-y-2">
                  {TRUCK_TYPES.map((t) => (
                    <label
                      key={t.value}
                      className={`flex items-center gap-3 p-4 bg-white rounded-xl border cursor-pointer transition-fast ${
                        truckType === t.value ? "border-river bg-river-50/30" : "border-ink-100 hover:border-river hover:bg-river-50/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name="truckType"
                        value={t.value}
                        checked={truckType === t.value}
                        onChange={() => setTruckType(t.value)}
                        className="w-4 h-4 accent-river flex-shrink-0"
                      />
                      <div>
                        <p className="text-sm font-bold text-ink">{t.label}</p>
                        <p className="text-xs text-ink-400 mt-0.5">{t.sub}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </section>

              <section>
                <label htmlFor="plate" className="input-label">Vehicle plate number</label>
                <input
                  id="plate"
                  type="text"
                  placeholder="e.g. KLA 123 EBY"
                  className="input uppercase"
                  value={plate}
                  onChange={(e) => setPlate(e.target.value.toUpperCase())}
                />
              </section>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <h2 className="text-base font-bold text-ink mb-1">Vehicle documents</h2>
                <p className="text-xs text-ink-400 mb-5">Upload clear photos of each document. Files must be under 5 MB.</p>
              </div>

              {[
                { id: "licence",  label: "Driver's licence", hint: "Front and back", state: licenceFile, set: setLicenceFile },
                { id: "reg",      label: "Vehicle registration", hint: "Yellow/green card", state: regFile, set: setRegFile },
                { id: "photo",    label: "Passport photograph", hint: "Plain white background", state: photoFile, set: setPhotoFile },
              ].map((doc) => (
                <div key={doc.id} className="mb-4">
                  <label className="input-label">{doc.label}</label>
                  <label
                    htmlFor={doc.id}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 border-dashed cursor-pointer transition-fast ${
                      doc.state ? "border-river bg-river-50/30" : "border-ink-200 bg-white hover:border-river hover:bg-river-50/20"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${doc.state ? "bg-river text-white" : "bg-ink-50 text-ink-400"}`}>
                      {doc.state ? <CheckCircle2 size={18} /> : <Upload size={18} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      {doc.state ? (
                        <p className="text-sm font-semibold text-river truncate">{doc.state}</p>
                      ) : (
                        <>
                          <p className="text-sm font-semibold text-ink">Tap to upload</p>
                          <p className="text-xs text-ink-400 mt-0.5">{doc.hint}</p>
                        </>
                      )}
                    </div>
                    <FileText size={16} className="text-ink-300 flex-shrink-0" />
                    <input
                      id={doc.id}
                      type="file"
                      accept="image/*,.pdf"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) doc.set(file.name);
                      }}
                    />
                  </label>
                </div>
              ))}

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-ink-50 border border-ink-100">
                <Info size={14} className="text-ink-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-ink-500 leading-relaxed">
                  Your documents are reviewed by our team and are never shared with third parties.
                </p>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div>
                <h2 className="text-base font-bold text-ink mb-1">Identity &amp; payout</h2>
                <p className="text-xs text-ink-400 mb-5">We need your NIN to verify your identity and a bank account to pay you.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="nin" className="input-label">National Identification Number (NIN)</label>
                  <input
                    id="nin"
                    type="text"
                    inputMode="numeric"
                    placeholder="11-digit NIN"
                    maxLength={11}
                    className="input tracking-widest"
                    value={nin}
                    onChange={(e) => setNin(e.target.value.replace(/\D/g, "").slice(0, 11))}
                  />
                  <p className="text-xs text-ink-400 mt-1.5">Dial *346# to get your NIN</p>
                </div>

                <div>
                  <label htmlFor="bankName" className="input-label">Bank</label>
                  <select
                    id="bankName"
                    className="input text-ink bg-white"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                  >
                    <option value="">Select bank&hellip;</option>
                    {BANKS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="accountNum" className="input-label">Account number</label>
                  <input
                    id="accountNum"
                    type="text"
                    inputMode="numeric"
                    placeholder="10-digit account number"
                    maxLength={10}
                    className="input tracking-widest"
                    value={accountNum}
                    onChange={(e) => setAccountNum(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  />
                  {accountNum.length > 0 && accountNum.length < 10 && (
                    <p className="text-xs text-red-500 mt-1.5">Account number must be 10 digits</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
                <Info size={14} className="text-river flex-shrink-0 mt-0.5" />
                <p className="text-xs text-ink-600 leading-relaxed">
                  Payouts are processed automatically after each confirmed delivery. SandLink deducts no fee from driver earnings.
                </p>
              </div>
            </>
          )}

        </div>
      </main>

      {/* Sticky footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper mx-auto">
          {step < 3 ? (
            <button
              className="btn-primary w-full"
              disabled={step === 1 ? !step1Valid : !step2Valid}
              onClick={() => setStep((s) => (s + 1) as 2 | 3)}
            >
              {step === 1 ? "Continue to vehicle docs" : "Continue to documents"}
              <ArrowRight size={18} className="ml-auto" />
            </button>
          ) : (
            <button
              className="btn-primary w-full"
              disabled={!step3Valid}
              onClick={() => setSubmitted(true)}
            >
              Submit application
              <ArrowRight size={18} className="ml-auto" />
            </button>
          )}
          {step === 1 && (
            <p className="text-center text-xs text-ink-400 mt-3">
              Already registered?{" "}
              <Link href="/driver/sign-in" className="text-river font-semibold hover:underline">Sign in</Link>
            </p>
          )}
        </div>
      </div>

    </div>
  );
}