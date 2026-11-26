import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";

export const metadata: Metadata = { title: "Edit driver profile" };

const LGAS = [
  "Abakaliki","Afikpo North","Afikpo South","Ebonyi",
  "Ezza North","Ezza South","Ikwo","Ishielu","Ivo",
  "Izzi","Ohaukwu","Ohaozara","Onicha",
];

const DRIVER = {
  name: "Chukwuemeka Eze",
  phone: "+234 803 XXX XXXX",
  lga: "Abakaliki",
  truckType: "5-tonne",
  plate: "KLA 234 EBY",
};

export default function DriverEditAccountPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link href="/driver/account" className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast">
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Account</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Edit profile</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28">
        <div className="page-wrapper max-w-sm mx-auto space-y-5">

          {/* Full name (read-only after verification) */}
          <div>
            <label className="input-label">Full name</label>
            <input type="text" defaultValue={DRIVER.name} disabled className="input bg-ink-50 text-ink-400 cursor-not-allowed" />
            <p className="text-xs text-ink-400 mt-1.5 flex items-center gap-1">
              <Info size={11} />Name is locked after account verification.
            </p>
          </div>

          {/* Phone (read-only) */}
          <div>
            <label className="input-label">Phone number</label>
            <input type="text" defaultValue={DRIVER.phone} disabled className="input bg-ink-50 text-ink-400 cursor-not-allowed" />
            <p className="text-xs text-ink-400 mt-1.5 flex items-center gap-1">
              <Info size={11} />To change your phone number, contact support.
            </p>
          </div>

          {/* Home LGA */}
          <div>
            <label htmlFor="lga" className="input-label">Home LGA</label>
            <select id="lga" defaultValue={DRIVER.lga} className="input text-ink bg-white">
              {LGAS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          {/* Truck type (read-only) */}
          <div>
            <label className="input-label">Truck type</label>
            <input type="text" defaultValue={DRIVER.truckType} disabled className="input bg-ink-50 text-ink-400 cursor-not-allowed" />
            <p className="text-xs text-ink-400 mt-1.5 flex items-center gap-1">
              <Info size={11} />Truck type is set during registration and cannot be changed.
            </p>
          </div>

          {/* Plate number */}
          <div>
            <label htmlFor="plate" className="input-label">Plate number</label>
            <input
              id="plate"
              type="text"
              defaultValue={DRIVER.plate}
              placeholder="KLA 234 EBY"
              className="input uppercase"
              style={{ textTransform: "uppercase" }}
            />
            <p className="text-xs text-ink-400 mt-1.5">If your plate has changed, update it here.</p>
          </div>

        </div>
      </main>

      {/* Sticky footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60 px-4 py-4">
        <div className="page-wrapper max-w-sm mx-auto flex gap-3">
          <Link
            href="/driver/account"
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
