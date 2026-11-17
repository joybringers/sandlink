import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, Building2, Upload, Info } from "lucide-react";
import { TopBar } from "@/components/ui/TopBar";

export const metadata: Metadata = { title: "Register as seller" };

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

export default function SellerSignUpPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar back={{ href: "/sell", label: "Sell with us" }} title="Register" />

      <main className="flex-1 px-4 py-6 pb-32">
        <div className="page-wrapper max-w-sm mx-auto space-y-8">

          <div>
            <h1 className="text-2xl font-bold text-ink">Register as a seller</h1>
            <p className="text-ink-600 mt-1">
              Takes about 10 minutes. We will verify your documents within 1 working day.
            </p>
          </div>

          {/* Step 1 — Business details */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-ink"
                style={{ background: "#C8954C" }}
              >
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
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lga" className="input-label">Your LGA (where you dig from)</label>
                <select id="lga" className="input text-ink bg-white" defaultValue="">
                  <option value="" disabled>Choose LGA...</option>
                  {LGAS.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Step 2 — Document uploads */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-ink"
                style={{ background: "#C8954C" }}
              >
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

              {[
                { id: "id-doc",   label: "Government-issued ID",   required: true,  hint: "NIN card, voter's card, passport or driver's licence" },
                { id: "biz-doc",  label: "Business registration",  required: false, hint: "CAC certificate or business name registration (if you have it)" },
                { id: "util-doc", label: "Utility bill",           required: false, hint: "Any bill showing your business address (electricity, water, etc.)" },
              ].map((doc) => (
                <div key={doc.id}>
                  <label htmlFor={doc.id} className="input-label flex items-center gap-1">
                    {doc.label}
                    {doc.required && (
                      <span className="text-danger" aria-hidden>*</span>
                    )}
                    {!doc.required && (
                      <span className="text-sm font-normal text-ink-400">(optional)</span>
                    )}
                  </label>
                  <div className="border-2 border-dashed border-ink-200 rounded-2xl p-6 text-center hover:border-river-300 transition-fast cursor-pointer">
                    <Upload size={24} className="text-ink-300 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-ink">Tap to upload photo or PDF</p>
                    <p className="text-xs text-ink-400 mt-1">{doc.hint}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Step 3 — Sand types */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-ink"
                style={{ background: "#C8954C" }}
              >
                3
              </span>
              <h2 className="text-lg font-bold text-ink">What sand do you sell?</h2>
            </div>
            <p className="text-sm text-ink-500 mb-4">
              Select all that apply. You can set exact prices after registration.
            </p>
            <div className="space-y-3">
              {[
                { id: "sharp",   label: "Sharp Sand",   sub: "Aja ike · for concrete and blocks" },
                { id: "plaster", label: "Plaster Sand",  sub: "Aja mgbado · for rendering walls" },
                { id: "filling", label: "Filling Sand",  sub: "Aja olu · for raising ground levels" },
              ].map((s) => (
                <label
                  key={s.id}
                  className="card flex items-center gap-4 p-4 cursor-pointer hover:shadow-card-hover transition-all"
                >
                  <input type="checkbox" value={s.id} className="w-5 h-5 accent-river" />
                  <div>
                    <p className="text-base font-semibold text-ink">{s.label}</p>
                    <p className="text-sm text-ink-400 italic">{s.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* Terms */}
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
        <div className="page-wrapper max-w-sm mx-auto">
          <button className="btn-primary w-full">
            Submit registration
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
