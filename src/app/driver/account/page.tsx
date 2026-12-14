import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Truck, Phone, ChevronRight,
  CheckCircle2, Clock, Wallet, Shield,
  HelpCircle, FileText, LogOut, Bell, Star
} from "lucide-react";

export const metadata: Metadata = { title: "Driver account" };

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const DRIVER = {
  name: "Chukwuemeka Eze",
  phone: "+234 803 XXX XXXX",
  plate: "KLA 234 EBY",
  truckType: "5-tonne truck",
  lga: "Abakaliki",
  memberSince: "August 2026",
  deliveriesCompleted: 42,
  totalEarned: 58800,
  rating: 4.7,
  verified: true,
};

export default function DriverAccountPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/driver/dashboard"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Dashboard</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">My account</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-16">
        <div className="page-wrapper mx-auto space-y-5">

          {/* Profile card */}
          <div className="card p-5 text-center">
            <div className="w-16 h-16 bg-river-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <Truck size={26} className="text-river" />
            </div>
            <h2 className="text-lg font-bold text-ink">{DRIVER.name}</h2>
            <div className="flex items-center justify-center gap-1.5 mt-1">
              {DRIVER.verified && <CheckCircle2 size={14} className="text-success" />}
              <p className="text-sm text-ink-500">{DRIVER.verified ? "Verified driver" : "Pending verification"}</p>
            </div>
            <p className="text-xs text-ink-400 mt-1">Member since {DRIVER.memberSince}</p>

            <div className="mt-4 pt-4 border-t border-ink-100 grid grid-cols-3 gap-3">
              <div>
                <p className="text-sm font-black text-ink">{DRIVER.deliveriesCompleted}</p>
                <p className="text-xs text-ink-400 mt-0.5">Deliveries</p>
              </div>
              <div>
                <p className="text-sm font-black text-ink">{fmt(DRIVER.totalEarned)}</p>
                <p className="text-xs text-ink-400 mt-0.5">Total earned</p>
              </div>
              <div>
                <p className="text-sm font-black text-ink flex items-center gap-1">
                  {DRIVER.rating}
                  <Star size={12} className="text-ochre fill-ochre" />
                </p>
                <p className="text-xs text-ink-400 mt-0.5">Rating</p>
              </div>
            </div>
          </div>

          {/* Vehicle details */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-sm font-bold text-ink">Vehicle &amp; contact</h2>
            </div>
            <div className="divide-y divide-ink-100">
              <div className="px-5 py-3.5 flex items-center gap-3">
                <Truck size={15} className="text-ink-400 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink">{DRIVER.truckType}</p>
                  <p className="text-xs text-ink-400 mt-0.5">Plate: {DRIVER.plate}</p>
                </div>
              </div>
              <div className="px-5 py-3.5 flex items-center gap-3">
                <Phone size={15} className="text-ink-400 flex-shrink-0" />
                <span className="text-sm font-semibold text-ink flex-1">{DRIVER.phone}</span>
                <CheckCircle2 size={14} className="text-success flex-shrink-0" />
              </div>
              <div className="px-5 py-3.5 flex items-center gap-3">
                <Clock size={15} className="text-ink-400 flex-shrink-0" />
                <span className="text-sm text-ink flex-1">Base LGA: <span className="font-semibold">{DRIVER.lga}</span></span>
              </div>
            </div>
          </div>

          {/* Account links */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-sm font-bold text-ink">Account</h2>
            </div>
            <div className="divide-y divide-ink-100">
              {[
                { href: "/driver/deliveries", Icon: CheckCircle2, label: "Delivery history", sub: `${DRIVER.deliveriesCompleted} completed` },
                { href: "/driver/earnings",   Icon: Wallet,       label: "Earnings",         sub: "Payout history" },
                { href: "/notifications",     Icon: Bell,         label: "Notifications",    sub: "Manage alerts" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="px-5 py-4 flex items-center gap-4 hover:bg-ink-50 transition-fast"
                >
                  <div className="w-9 h-9 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <l.Icon size={16} className="text-river" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-ink">{l.label}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{l.sub}</p>
                  </div>
                  <ChevronRight size={15} className="text-ink-300 flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* Help & legal */}
          <div className="card overflow-hidden">
            <div className="divide-y divide-ink-100">
              {[
                { href: "/support", Icon: HelpCircle, label: "Help & support" },
                { href: "/terms",   Icon: FileText,   label: "Terms of service" },
                { href: "/privacy", Icon: Shield,     label: "Privacy policy" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="px-5 py-4 flex items-center gap-4 hover:bg-ink-50 transition-fast"
                >
                  <div className="w-9 h-9 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <l.Icon size={16} className="text-ink-400" />
                  </div>
                  <p className="text-sm font-semibold text-ink flex-1">{l.label}</p>
                  <ChevronRight size={15} className="text-ink-300 flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          <button className="w-full flex items-center justify-center gap-2 h-12 border border-ink-200 text-ink-600 font-semibold rounded-2xl hover:bg-ink-50 transition-fast text-sm">
            <LogOut size={16} />
            Sign out
          </button>

          <p className="text-center text-xs text-ink-400 pb-4">SandLink v1.0.0 by ELMORIL LTD</p>

        </div>
      </main>

    </div>
  );
}
