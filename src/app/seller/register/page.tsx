"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight, ArrowLeft, CheckCircle2,
  MapPin, Clock, Info, Mountain, Waves, Layers,
  Shield, CreditCard, Mail, Loader2, Zap, AlertCircle
} from "lucide-react";

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

const SAND_TYPES = [
  { value: "sharp",   label: "Sharp Sand",   igbo: "Nkume Oji", Icon: Mountain },
  { value: "plaster", label: "Plaster Sand", igbo: "Nkume Ede", Icon: Waves    },
  { value: "filling", label: "Filling Sand", igbo: "Nkume Olu", Icon: Layers   },
];

const STEPS = [
  { n: 1, label: "Your details" },
  { n: 2, label: "Coverage" },
  { n: 3, label: "Documents" },
];

function StepBar({ current }: { current: number }) {
  return (
    <div className="bg-white border-b border-ink-100 px-4 py-4">
      <div className="page-wrapper mx-auto flex items-center gap-0">
        {STEPS.map((s, i) => (
          <div key={s.n} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-fast ${
                s.n < current  ? "bg-river text-white"
                : s.n === current ? "bg-river text-white ring-4 ring-river-100"
                : "bg-ink-100 text-ink-400"
              }`}>
                {s.n < current ? <CheckCircle2 size={16} /> : s.n}
              </div>
              <span className={`text-xs font-semibold ${s.n === current ? "text-river" : "text-ink-400"}`}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-px mx-2 mt-[-12px] ${s.n < current ? "bg-river" : "bg-ink-200"}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

type NinStatus = "idle" | "checking" | "verified" | "failed";
type ApprovalMode = "instant" | "manual";

export default function SellerRegisterPage() {
  const router = useRouter();
  const [step, setStep]           = useState(1);
  const [bizName, setBizName]     = useState("");
  const [ownerName, setOwner]     = useState("");
  const [email, setEmail]         = useState("");
  const [phone, setPhone]         = useState("");
  const [sandTypes, setSandTypes] = useState<string[]>([]);
  const [lgas, setLgas]           = useState<string[]>([]);
  const [cutoff, setCutoff]       = useState("13:00");
  const [showAllLgas, setShowAll] = useState(false);
  const [nin, setNin]             = useState("");
  const [bankName, setBankName]   = useState("");
  const [accountNum, setAccNum]   = useState("");
  const [ninStatus, setNinStatus] = useState<NinStatus>("idle");
  const [approvalMode, setApprovalMode] = useState<ApprovalMode | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function toggleSand(v: string) {
    setSandTypes((p) => p.includes(v) ? p.filter((x) => x !== v) : [...p, v]);
  }
  function toggleLga(v: string) {
    setLgas((p) => p.includes(v) ? p.filter((x) => x !== v) : [...p, v]);
  }

  const step1Valid = bizName.trim().length > 0 && ownerName.trim().length > 0 && phone.replace(/\D/g,"").length >= 10 && sandTypes.length > 0;
  const step2Valid = lgas.length > 0;
  const step3Valid = nin.trim().length >= 10 && bankName.trim().length > 0 && accountNum.replace(/\D/g,"").length === 10;

  function handleSubmit() {
    if (!step3Valid || ninStatus === "checking") return;
    setNinStatus("checking");
    setTimeout(() => {
      const verified = nin.length === 11;
      setNinStatus(verified ? "verified" : "failed");
      setApprovalMode(verified ? "instant" : "manual");
      setTimeout(() => setSubmitted(true), verified ? 1200 : 800);
    }, 2000);
  }

  if (ninStatus === "checking") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4 text-center space-y-5">
        <div className="w-16 h-16 bg-river-50 rounded-full flex items-center justify-center">
          <Loader2 size={32} className="text-river animate-spin" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-ink">Verifying your identity</h2>
          <p className="text-sm text-ink-500 mt-1">Checking your NIN with NIMC&hellip;</p>
        </div>
      </div>
    );
  }

  if (submitted && approvalMode === "instant") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4">
        <div className="page-wrapper mx-auto text-center space-y-5 max-w-sm">
          <div className="w-20 h-20 bg-river rounded-full flex items-center justify-center mx-auto">
            <Zap size={36} className="text-white" />
          </div>
          <div>
            <span className="badge-green text-sm mb-2 inline-block">Identity verified</span>
            <h2 className="text-xl font-bold text-ink mt-2">You are approved!</h2>
            <p className="text-sm text-ink-500 mt-2 leading-relaxed">
              Your NIN matched our records. Your seller account is live immediately &mdash; you can start adding listings now.
            </p>
          </div>
          <div className="card p-4 text-left space-y-1.5">
            <p className="text-xs text-ink-400">Business</p>
            <p className="text-sm font-bold text-ink">{bizName}</p>
            <p className="text-xs text-ink-400 mt-1">Reference</p>
            <p className="text-sm font-bold text-ink">SLR-2026-{String(Math.floor(Math.random()*9000)+1000)}</p>
          </div>
          <Link href="/seller/sign-in" className="btn-primary inline-flex">
            Sign in and start selling
            <ArrowRight size={18} className="ml-1" />
          </Link>
        </div>
      </div>
    );
  }

  if (submitted && approvalMode === "manual") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4">
        <div className="page-wrapper mx-auto text-center space-y-5 max-w-sm">
          <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto">
            <AlertCircle size={36} className="text-amber-500" />
          </div>
          <div>
            <span className="badge-orange text-sm mb-2 inline-block">Manual review</span>
            <h2 className="text-xl font-bold text-ink mt-2">Application submitted</h2>
            <p className="text-sm text-ink-500 mt-2 leading-relaxed">
              We could not verify your NIN automatically. Our team will review your documents and approve your account within 24 hours. You will receive an SMS.
            </p>
          </div>
          <div className="card p-4 text-left space-y-1.5">
            <p className="text-xs text-ink-400">Business</p>
            <p className="text-sm font-bold text-ink">{bizName}</p>
            <p className="text-xs text-ink-400 mt-1">Reference</p>
            <p className="text-sm font-bold text-ink">SLR-2026-{String(Math.floor(Math.random()*9000)+1000)}</p>
          </div>
          <Link href="/seller/sign-in" className="btn-primary inline-flex">
            Sign in as seller
            <ArrowRight size={18} className="ml-1" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          {step === 1 ? (
            <Link href="/" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
              <ArrowLeft size={20} />
            </Link>
          ) : (
            <button onClick={() => setStep((s) => s - 1)} className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
              <ArrowLeft size={20} />
            </button>
          )}
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Become a seller</h1>
          </div>
        </div>
      </header>

      <StepBar current={step} />

      {step === 1 && (
        <main className="flex-1 px-4 py-4 pb-28">
          <div className="page-wrapper mx-auto space-y-4">

            <div className="flex items-start gap-2.5 px-3 py-2.5 rounded-xl bg-river-50 border border-river-100">
              <Info size={13} className="text-river flex-shrink-0 mt-0.5" />
              <p className="text-xs text-ink-600">
                You will need a valid NIN or national ID, CAC registration (if applicable), and your bank details for payouts.
              </p>
            </div>

            <section>
              <h2 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-3">Business details</h2>
              <div className="space-y-3">
                <div>
                  <label htmlFor="bizName" className="input-label">Business name</label>
                  <input id="bizName" type="text" value={bizName} onChange={(e) => setBizName(e.target.value)} placeholder="e.g. Obinna Sand Supplies" className="input" />
                </div>
                <div>
                  <label htmlFor="ownerName" className="input-label">Owner / contact name</label>
                  <input id="ownerName" type="text" value={ownerName} onChange={(e) => setOwner(e.target.value)} placeholder="Your full name" className="input" />
                </div>
                <div>
                  <label htmlFor="email" className="input-label">
                    Email address
                    <span className="text-ink-400 font-normal ml-1">(optional)</span>
                  </label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-300" />
                    <input
                      id="email"
                      type="email"
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="yourname@email.com"
                      className="input pl-10"
                    />
                  </div>
                  <p className="text-xs text-ink-400 mt-1">Used for payout receipts and account notifications.</p>
                </div>
                <div>
                  <label htmlFor="phone" className="input-label">Phone number</label>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center px-3 bg-white border border-ink-200 rounded-[0.625rem] text-sm font-semibold text-ink flex-shrink-0 select-none h-11">+234</div>
                    <input id="phone" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="800 000 0000" className="input flex-1" />
                  </div>
                </div>
                <div>
                  <label className="input-label">
                    Sand types you sell
                    <span className="text-danger ml-1" aria-hidden>*</span>
                  </label>
                  <div className="space-y-1.5 mt-1">
                    {SAND_TYPES.map((t) => (
                      <label key={t.value} className={`flex items-center gap-2.5 px-3 py-2.5 bg-white rounded-xl border-2 cursor-pointer transition-fast ${sandTypes.includes(t.value) ? "border-river bg-river-50/50" : "border-ink-100 hover:border-river"}`}>
                        <input type="checkbox" value={t.value} checked={sandTypes.includes(t.value)} onChange={() => toggleSand(t.value)} className="w-4 h-4 accent-river flex-shrink-0" />
                        <t.Icon size={15} className="text-river flex-shrink-0" />
                        <span className="text-sm font-semibold text-ink">{t.label}</span>
                        <span className="text-xs text-ink-400 ml-1">{t.igbo}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </section>

          </div>
        </main>
      )}

      {step === 2 && (
        <main className="flex-1 px-4 py-4 pb-28">
          <div className="page-wrapper mx-auto space-y-5">

            <div>
              <h2 className="text-base font-bold text-ink">Where do you deliver?</h2>
              <p className="text-sm text-ink-500 mt-1">Select every LGA you can deliver sand to. You can change this later.</p>
            </div>

            <section>
              <div className="flex items-center gap-1.5 mb-2">
                <MapPin size={13} className="text-river" />
                <h3 className="text-xs font-semibold text-ink-400 uppercase tracking-wider">Delivery LGAs</h3>
                {lgas.length > 0 && <span className="badge-blue">{lgas.length} selected</span>}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {(showAllLgas ? LGAS : LGAS.slice(0, 6)).map((lga) => (
                  <label key={lga} className={`flex items-center gap-2 px-2.5 py-2.5 bg-white rounded-xl border-2 cursor-pointer transition-fast ${lgas.includes(lga) ? "border-river bg-river-50/50" : "border-ink-100 hover:border-river"}`}>
                    <input type="checkbox" name="lgas" value={lga} checked={lgas.includes(lga)} onChange={() => toggleLga(lga)} className="w-3.5 h-3.5 accent-river flex-shrink-0" />
                    <span className="text-xs font-semibold text-ink">{lga}</span>
                  </label>
                ))}
                {!showAllLgas && (
                  <button onClick={() => setShowAll(true)} className="col-span-2 h-9 border border-dashed border-ink-300 rounded-xl text-xs text-ink-500 hover:border-river hover:text-river transition-fast">
                    Show all 13 LGAs
                  </button>
                )}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-1.5 mb-2">
                <Clock size={13} className="text-river" />
                <h3 className="text-xs font-semibold text-ink-400 uppercase tracking-wider">Accept orders until</h3>
              </div>
              <select value={cutoff} onChange={(e) => setCutoff(e.target.value)} className="input text-ink bg-white">
                {["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <p className="text-xs text-ink-400 mt-1">Deliveries run 08:00 - 17:00 daily.</p>
            </section>

          </div>
        </main>
      )}

      {step === 3 && (
        <main className="flex-1 px-4 py-4 pb-28">
          <div className="page-wrapper mx-auto space-y-5">

            <div>
              <h2 className="text-base font-bold text-ink">Verification &amp; payout</h2>
              <p className="text-sm text-ink-500 mt-1">We need to verify your identity and set up your payout account.</p>
            </div>

            <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-river-50 border border-river-100">
              <Zap size={14} className="text-river flex-shrink-0 mt-0.5" />
              <p className="text-xs text-ink-600 leading-relaxed">
                If your 11-digit NIN matches NIMC records, your account is approved <span className="font-semibold">instantly</span>. Otherwise your application goes to manual review (up to 24 hours).
              </p>
            </div>

            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-ink-400 uppercase tracking-wider flex items-center gap-1.5">
                <Shield size={13} className="text-river" />
                Identity
              </h3>
              <div>
                <label htmlFor="nin" className="input-label">
                  NIN (National Identification Number)
                  <span className="text-danger ml-1" aria-hidden>*</span>
                </label>
                <input id="nin" type="text" inputMode="numeric" value={nin} onChange={(e) => setNin(e.target.value.replace(/\D/g,"").slice(0,11))} placeholder="11-digit NIN" className="input tracking-widest" maxLength={11} />
                <p className="text-xs text-ink-400 mt-1">Dial *346# on your phone to retrieve your NIN. {nin.length}/11 digits.</p>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-ink-400 uppercase tracking-wider flex items-center gap-1.5">
                <CreditCard size={13} className="text-river" />
                Payout account
              </h3>
              <div>
                <label htmlFor="bankName" className="input-label">Bank name</label>
                <select id="bankName" value={bankName} onChange={(e) => setBankName(e.target.value)} className="input text-ink bg-white">
                  <option value="" disabled>Select your bank&hellip;</option>
                  {["Access Bank","First Bank","GTBank","Keystone Bank","Polaris Bank","Sterling Bank","UBA","Union Bank","Zenith Bank"].map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="accNum" className="input-label">
                  Account number
                  <span className="text-danger ml-1" aria-hidden>*</span>
                </label>
                <input id="accNum" type="text" inputMode="numeric" value={accountNum} onChange={(e) => setAccNum(e.target.value.replace(/\D/g,"").slice(0,10))} placeholder="10-digit account number" className="input tracking-widest" maxLength={10} />
              </div>
            </section>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-ink-50 border border-ink-100">
              <Info size={13} className="text-ink-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-ink-600 leading-relaxed">
                Your payout will be sent to this account after each confirmed delivery. SandLink deducts a 6% platform fee.
              </p>
            </div>

          </div>
        </main>
      )}

      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper mx-auto">
          {step === 1 && (
            <button className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed" disabled={!step1Valid} onClick={() => setStep(2)}>
              Continue to coverage
              <ArrowRight size={18} className="ml-auto" />
            </button>
          )}
          {step === 2 && (
            <button className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed" disabled={!step2Valid} onClick={() => setStep(3)}>
              Continue to documents
              <ArrowRight size={18} className="ml-auto" />
            </button>
          )}
          {step === 3 && (
            <button className="btn-primary w-full disabled:opacity-40 disabled:cursor-not-allowed" disabled={!step3Valid} onClick={handleSubmit}>
              Verify &amp; submit
              <ArrowRight size={18} className="ml-auto" />
            </button>
          )}
          {step === 1 && (
            <p className="text-center text-xs text-ink-400 mt-3">
              Already registered?{" "}
              <Link href="/seller/sign-in" className="text-river font-semibold hover:underline">Sign in</Link>
            </p>
          )}
        </div>
      </div>

    </div>
  );
}