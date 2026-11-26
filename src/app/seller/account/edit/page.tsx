import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = { title: "Edit account" };

const LGAS = [
  "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
  "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
  "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
];

const CURRENT = {
  businessName: "Obinna Sand Supplies",
  ownerName: "Obinna Okeke",
  about: "We supply quality sharp sand, plaster sand and filling sand sourced directly from approved quarries.",
  lgas: ["Abakaliki", "Ebonyi", "Izzi"],
  acceptsUntil: "15:00",
};

export default function SellerAccountEditPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/seller/account"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">My account</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Edit account</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          {/* Business details */}
          <section>
            <h2 className="text-base font-bold text-ink mb-4">Business details</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="bizName" className="input-label">Business name</label>
                <input id="bizName" type="text" defaultValue={CURRENT.businessName} className="input" />
              </div>
              <div>
                <label htmlFor="ownerName" className="input-label">Owner name</label>
                <input id="ownerName" type="text" defaultValue={CURRENT.ownerName} className="input" />
              </div>
              <div>
                <label htmlFor="phone" className="input-label">
                  Phone number
                </label>
                <input
                  id="phone"
                  type="tel"
                  disabled
                  value="+234 801 XXX XXXX"
                  className="input opacity-50 cursor-not-allowed bg-ink-50"
                />
                <p className="text-xs text-ink-400 mt-1">
                  To change your phone number, contact support.
                </p>
              </div>
              <div>
                <label htmlFor="about" className="input-label">
                  About your business
                  <span className="text-sm font-normal text-ink-400 ml-1">(optional)</span>
                </label>
                <textarea
                  id="about"
                  rows={4}
                  defaultValue={CURRENT.about}
                  className="input h-auto py-3 leading-relaxed resize-none"
                />
              </div>
            </div>
          </section>

          {/* Delivery coverage */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={15} className="text-river" />
              <h2 className="text-base font-bold text-ink">Delivery coverage</h2>
            </div>
            <p className="text-xs text-ink-400 mb-3">Select every LGA you can deliver to.</p>
            <div className="grid grid-cols-2 gap-2">
              {LGAS.map((lga) => (
                <label
                  key={lga}
                  className="flex items-center gap-2.5 p-3 bg-white rounded-xl border border-ink-100 cursor-pointer hover:border-river hover:bg-river-50/30 transition-fast"
                >
                  <input
                    type="checkbox"
                    name="lgas"
                    value={lga}
                    defaultChecked={CURRENT.lgas.includes(lga)}
                    className="w-4 h-4 accent-river flex-shrink-0"
                  />
                  <span className="text-sm font-semibold text-ink">{lga}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Operating hours */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Clock size={15} className="text-river" />
              <h2 className="text-base font-bold text-ink">Operating hours</h2>
            </div>
            <div className="space-y-3">
              <div>
                <label htmlFor="acceptsUntil" className="input-label">
                  Accept orders until
                </label>
                <select id="acceptsUntil" className="input text-ink bg-white" defaultValue={CURRENT.acceptsUntil}>
                  {["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00"].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <p className="text-xs text-ink-400 mt-1">
                  Orders placed after this time will be for the next available slot. Deliveries always run 08:00 – 17:00.
                </p>
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* Sticky save */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto flex gap-3">
          <Link
            href="/seller/account"
            className="h-12 px-5 flex items-center justify-center border border-ink-200 text-ink-600 font-semibold rounded-2xl hover:bg-ink-50 transition-fast text-sm flex-shrink-0"
          >
            Cancel
          </Link>
          <button className="btn-primary flex-1">
            Save changes
            <ArrowRight size={18} className="ml-auto" />
          </button>
        </div>
      </div>

    </div>
  );
}
