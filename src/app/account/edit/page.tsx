import type { Metadata } from "next";
import { ArrowLeft, Phone, User, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = { title: "Edit profile" };

export default function AccountEditPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/account"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">My account</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Edit profile</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-32">
        <div className="page-wrapper max-w-sm mx-auto space-y-7">

          <div>
            <h2 className="text-2xl font-bold text-ink">Your details</h2>
            <p className="text-ink-500 mt-1">These details appear on your orders and receipts.</p>
          </div>

          {/* Name */}
          <div>
            <label htmlFor="name" className="input-label">
              <span className="flex items-center gap-1.5">
                <User size={14} className="text-ink-400" />
                Full name
              </span>
            </label>
            <input
              id="name"
              type="text"
              defaultValue="Nnamdi Ezenwachi"
              className="input"
            />
          </div>

          {/* Phone — read only */}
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
                defaultValue="807 XXX XXXX"
                className="input pl-16 opacity-60 cursor-not-allowed"
                readOnly
              />
            </div>
            <p className="text-xs text-ink-400 mt-2">
              Your phone number cannot be changed here. Contact support if you need to update it.
            </p>
          </div>

          {/* Default LGA */}
          <div>
            <label htmlFor="lga" className="input-label">Default delivery LGA</label>
            <select id="lga" className="input text-ink bg-white" defaultValue="Abakaliki">
              {[
                "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi",
                "Ezza North", "Ezza South", "Ikwo", "Ishielu", "Ivo",
                "Izzi", "Ohaukwu", "Ohaozara", "Onicha",
              ].map((l) => <option key={l}>{l}</option>)}
            </select>
            <p className="text-xs text-ink-400 mt-2">
              We pre-fill this on new orders. You can always change it at checkout.
            </p>
          </div>

          {/* Language */}
          <div>
            <label htmlFor="lang" className="input-label">Language</label>
            <select id="lang" className="input text-ink bg-white" defaultValue="en">
              <option value="en">English</option>
              <option value="ig">Igbo</option>
            </select>
          </div>

        </div>
      </main>

      {/* Sticky save */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-6 pt-4"
        style={{ background: "linear-gradient(to top, rgba(251,246,236,1) 0%, rgba(251,246,236,0) 100%)" }}
      >
        <div className="page-wrapper max-w-sm mx-auto">
          <button className="btn-primary w-full">
            Save changes
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

    </div>
  );
}
