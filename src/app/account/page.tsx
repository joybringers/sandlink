import type { Metadata } from "next";
import Link from "next/link";
import {
  Package, ChevronRight, CheckCircle2,
  Phone, LogOut, Bell, Shield, HelpCircle, FileText
} from "lucide-react";
import BuyerNav from "@/components/BuyerNav";

export const metadata: Metadata = { title: "My account" };

const BUYER = {
  name: "Nnamdi Ezenwachi",
  phone: "+234 802 XXX XXXX",
  memberSince: "October 2026",
  ordersPlaced: 7,
  ordersCompleted: 6,
};

export default function BuyerAccountPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* River header */}
      <header className="bg-river px-4 pt-10 pb-8">
        <div className="page-wrapper max-w-sm mx-auto text-center">
          <div className="w-16 h-16 bg-white/15 rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="text-white text-2xl font-black">
              {BUYER.name.charAt(0)}
            </span>
          </div>
          <h1 className="text-xl font-bold text-white">{BUYER.name}</h1>
          <p className="text-river-100 text-sm mt-1">Member since {BUYER.memberSince}</p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="text-center">
              <p className="text-white font-black text-lg">{BUYER.ordersPlaced}</p>
              <p className="text-river-200 text-xs">Orders placed</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="text-white font-black text-lg">{BUYER.ordersCompleted}</p>
              <p className="text-river-200 text-xs">Completed</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-24">
        <div className="page-wrapper max-w-sm mx-auto space-y-5">

          {/* Phone */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-sm font-bold text-ink">Contact</h2>
            </div>
            <div className="px-5 py-4 flex items-center gap-3">
              <Phone size={16} className="text-ink-400 flex-shrink-0" />
              <span className="text-sm font-semibold text-ink flex-1">{BUYER.phone}</span>
              <span className="text-xs text-ink-400">Verified</span>
              <CheckCircle2 size={14} className="text-success flex-shrink-0" />
            </div>
          </div>

          {/* Account links */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-sm font-bold text-ink">Account</h2>
            </div>
            <div className="divide-y divide-ink-100">
              {[
                { href: "/orders",        Icon: Package,   label: "My orders",        sub: `${BUYER.ordersPlaced} orders` },
                { href: "/notifications", Icon: Bell,      label: "Notifications",    sub: "Manage alerts" },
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
            <div className="px-5 py-4 border-b border-ink-100">
              <h2 className="text-sm font-bold text-ink">Help &amp; legal</h2>
            </div>
            <div className="divide-y divide-ink-100">
              {[
                { href: "/support",  Icon: HelpCircle, label: "Help &amp; support",  sub: "Contact us or raise an issue" },
                { href: "/terms",    Icon: FileText,   label: "Terms of service",   sub: "Our terms &amp; conditions" },
                { href: "/privacy",  Icon: Shield,     label: "Privacy policy",     sub: "How we use your data" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="px-5 py-4 flex items-center gap-4 hover:bg-ink-50 transition-fast"
                >
                  <div className="w-9 h-9 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <l.Icon size={16} className="text-ink-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-ink" dangerouslySetInnerHTML={{ __html: l.label }} />
                    <p className="text-xs text-ink-400 mt-0.5" dangerouslySetInnerHTML={{ __html: l.sub }} />
                  </div>
                  <ChevronRight size={15} className="text-ink-300 flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* Sign out */}
          <button className="w-full flex items-center justify-center gap-2 h-12 border border-ink-200 text-ink-600 font-semibold rounded-2xl hover:bg-ink-50 transition-fast text-sm">
            <LogOut size={16} />
            Sign out
          </button>

          <p className="text-center text-xs text-ink-400 pb-4">SandLink v1.0.0 by ELMORIL LTD</p>

        </div>
      </main>

      <BuyerNav active="account" />

    </div>
  );
}
