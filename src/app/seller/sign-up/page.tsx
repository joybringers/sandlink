"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Phone, Building2, Upload, Info, CheckCircle2 } from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

const SAND_OPTS = [
  { id: "sharp",   label: "Sharp Sand",   sub: "Aja ike \u00B7 for concrete and blocks" },
  { id: "plaster", label: "Plaster Sand",  sub: "Aja mgbado \u00B7 for rendering walls" },
  { id: "filling", label: "Filling Sand",  sub: "Aja olu \u00B7 for raising ground levels" },
];

const DOC_LIST = [
  { id: "id-doc",   label: "Government-issued ID",   required: true,  hint: "NIN card, voter\u2019s card, passport or driver\u2019s licence" },
  { id: "biz-doc",  label: "Business registration",  required: false, hint: "CAC certificate or business name registration (if you have it)" },
  { id: "util-doc", label: "Utility bill",           required: false, hint: "Any bill showing your business address (electricity, water, etc.)" },
];

export default function SellerSignUpPage() {
  const [bizName, setBizName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [lga, setLga] = useState("");
  const [sandTypes, setSandTypes] = useState<string[]>([]);
  const [docs, setDocs] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function toggleSand(id: string) {
    setSandTypes((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  }

  const isValid =
    bizName.trim().length > 1 &&
    ownerName.trim().length > 1 &&
    phone.replace(/\D/g, "").length >= 10 &&
    lga !== "" &&
    sandTypes.length > 0 &&
    docs["id-doc"] !== undefined;

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4 text-center">
        <div className="w-16 h-16 bg-river/10 rounded-full flex items-center justify-center mb-5">
          <CheckCircle2 size={32} className="text-river" />
        </div>
        <h1 className="text-xl font-bold text-ink mb-2">Registration submitted</h1>
        <p className="text-sm text-ink-500 mb-1">Your reference number is:</p>
        <p className="text-base font-black text-river mb-5">
          SEL-2026-{Math.floor(10000 + Math.random() * 90000)}
        </p>
        <p className="text-xs text-ink-400 max-w-xs leading-relaxed mb-7">
          We will verify your documents within 1 working day and send you an SMS once your account is approved.
        </p>
        <Link href="/seller/sign-in" className="btn-primary inline-flex">
          Go to seller sign in
          <ArrowRight size={16} className="ml-auto" />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar back={{ href: "/sell", label: "Sell with us" }} title="Register" />

      <main className="flex-1 px-4 py-6 pb-32">
        <div className="page-wrapper mx-auto space-y-8">

          <div>
            <h1 className="text-2xl font-bold text-ink">Register as a seller</h1>
            <p className="text-ink-600 mt-1">
              Takes about 10 minutes. We will verify your documents within 1 working day.
            </p>
          </div>

          {/* Step 1 — Business details */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-ink bg-sand">
                1
              </span>
              <h2 className="text-lg font-bold text-ink">Business details</h2>
            </div>
            <div className="space-y-5">
              <div>
                <label htmlFor="biz-name" className="input-label">
                  <span className="flex items-center gap-1.5">
                    <Building2 size={14} className="text-ink-400" />
                    Business name
                  </span>
                </label>
                <input
                  id="biz-name"
                  type="text"
                  placeholder="e.g. Obinna Sand Supplies"
                  className="input"
                  autoComplete="organization"
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="owner-name" className="input-label">Your full name</label>
                <input
                  id="owner-name"
                  type="text"
                  placeholder="e.g. Chukwuemeka Obinna"
                  className="input"
                  autoComplete="name"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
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
                    autoComplete="tel"
                    placeholder="80X XXX XXXX"
                    className="input pl-16"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="lga" className="input-label">Your LGA (where you dig from)</label>
                <select
                  id="lga"
                  className="input text-ink bg-white"
                  value={lga}
                  onChange={(e) => setLga(e.target.value)}
                >
                  <option value="">Choose LGA&hellip;</option>
                  {LGAS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>
            </div>
          </section>

          {/* Step 2 — Document uploads */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-ink bg-sand">
                2
              </span>
              <h2 className="text-lg font-bold text-ink">Your documents</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
                <Info size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-800">
                  We need at least your government ID. Business documents are optional but help buyers trust you.
                </p>
              </div>
              {DOC_LIST.map((doc) => (
                <div key={doc.id}>
                  <label htmlFor={doc.id} className="input-label flex items-center gap-1">
                    {doc.label}
                    {doc.required && <span className="text-danger" aria-hidden>*</span>}
                    {!doc.required && <span className="text-sm font-normal text-ink-400">(optional)</span>}
                  </label>
                  <label
                    htmlFor={`file-${doc.id}`}
                    className={`flex items-center gap-4 border-2 border-dashed rounded-2xl p-5 cursor-pointer transition-fast ${
                      docs[doc.id] ? "border-river bg-river-50/30" : "border-ink-200 hover:border-river hover:bg-ink-50"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${docs[doc.id] ? "bg-river text-white" : "bg-ink-50 text-ink-400"}`}>
                      {docs[doc.id] ? <CheckCircle2 size={18} /> : <Upload size={18} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      {docs[doc.id] ? (
                        <p className="text-sm font-semibold text-river truncate">{docs[doc.id]}</p>
                      ) : (
                        <>
                          <p className="text-sm font-semibold text-ink">Tap to upload photo or PDF</p>
                          <p className="text-xs text-ink-400 mt-0.5">{doc.hint}</p>
                        </>
                      )}
                    </div>
                    <input
                      id={`file-${doc.id}`}
                      type="file"
                      accept="image/*,.pdf"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setDocs((prev) => ({ ...prev, [doc.id]: file.name }));
                      }}
                    />
                  </label>
                </div>
              ))}
            </div>
          </section>

          {/* Step 3 — Sand types */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-ink bg-sand">
                3
              </span>
              <h2 className="text-lg font-bold text-ink">What sand do you sell?</h2>
            </div>
            <p className="text-sm text-ink-500 mb-4">
              Select all that apply. You can set exact prices after registration.
            </p>
            <div className="space-y-3">
              {SAND_OPTS.map((s) => (
                <label
                  key={s.id}
                  className={`card flex items-center gap-4 p-4 cursor-pointer transition-all ${
                    sandTypes.includes(s.id) ? "ring-2 ring-river bg-river-50/30" : "hover:shadow-card-hover"
                  }`}
                >
                  <input
                    type="checkbox"
                    value={s.id}
                    checked={sandTypes.includes(s.id)}
                    onChange={() => toggleSand(s.id)}
                    className="w-5 h-5 accent-river flex-shrink-0"
                  />
                  <div>
                    <p className="text-base font-semibold text-ink">{s.label}</p>
                    <p className="text-sm text-ink-400 italic">{s.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <p className="text-sm text-ink-400 text-center leading-relaxed">
            By registering you agree to our{" "}
            <Link href="/terms" className="text-river underline">Seller terms</Link>
            {" "}and{" "}
            <Link href="/privacy" className="text-river underline">Privacy notice</Link>.
          </p>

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
            Submit registration
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}