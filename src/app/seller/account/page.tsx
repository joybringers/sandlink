import type { Metadata } from "next";
import Link from "next/link";
import SellerNav from "@/components/SellerNav";
import {
  ArrowLeft, Package, Shield, MapPin, Clock,
  ChevronRight, LogOut, Star, Phone,
  HelpCircle, FileText, Lock
} from "lucide-react";

export const metadata: Metadata = { title: "Seller account" };

const SELLER = {
  name: "Obinna Sand Supplies",
  owner: "Chike Obinna",
  phone: "+234 801 XXX XXXX",
  memberSince: "July 2026",
  rating: 4.8,
  reviewCount: 61,
  verified: true,
  lgas: ["Abakaliki", "Ebonyi", "Izzi"],
  hours: "08:00 – 15:00",
  totalOrders: 94,
  monthRevenue: 1134000,
};

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={12} className={n <= Math.round(rating) ? "text-ochre fill-ochre" : "text-ink-200"} />
      ))}
    </span>
  );
}

export default function SellerAccountPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/seller/dashboard"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Dashboard</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Account</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper mx-auto space-y-5">

          {/* Profile card */}
          <div className="card p-5">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-river rounded-2xl flex items-center justify-center flex-shrink-0">
                <Package size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-base font-bold text-ink">{SELLER.name}</p>
                  {SELLER.verified && <Shield size={13} className="text-river flex-shrink-0" />}
                </div>
                <p className="text-sm text-ink-500 mt-0.5">{SELLER.owner}</p>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <Stars rating={SELLER.rating} />
                  <span className="text-sm font-bold text-ink">{SELLER.rating}</span>
                  <span className="text-xs text-ink-400">({SELLER.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-ink-100 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-ink-400">Total orders</p>
                <p className="text-sm font-bold text-ink mt-0.5">{SELLER.totalOrders}</p>
              </div>
              <div>
                <p className="text-xs text-ink-400">This month</p>
                <p className="text-sm font-bold text-river mt-0.5">{fmt(SELLER.monthRevenue)}</p>
              </div>
            </div>

            <div className="mt-3 space-y-2 text-sm text-ink-500">
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-ink-400" />
                <span>{SELLER.phone}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={13} className="text-ink-400 flex-shrink-0 mt-0.5" />
                <span>{SELLER.lgas.join(", ")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={13} className="text-ink-400" />
                <span>{SELLER.hours}</span>
              </div>
            </div>

            <Link
              href="/seller/account/edit"
              className="mt-4 w-full h-10 flex items-center justify-center gap-2 border border-river text-river text-sm font-semibold rounded-xl hover:bg-river-50 transition-fast"
            >
              Edit profile
            </Link>
          </div>

          {/* Account links */}
          <div className="card overflow-hidden">
            {[
              { href: "/seller/listings",   Icon: Package,  label: "My listings" },
              { href: "/seller/orders",     Icon: Clock,    label: "Orders" },
            ].map(({ href, Icon, label }) => (
              <Link key={href} href={href} className="flex items-center gap-4 px-5 py-4 hover:bg-ink-50 transition-fast border-b last:border-0 border-ink-100">
                <Icon size={16} className="text-ink-400" />
                <span className="flex-1 text-sm font-semibold text-ink">{label}</span>
                <ChevronRight size={15} className="text-ink-300" />
              </Link>
            ))}
          </div>

          {/* Help & legal */}
          <div className="card overflow-hidden">
            {[
              { href: "/help",         Icon: HelpCircle, label: "Help & support" },
              { href: "/terms",        Icon: FileText,   label: "Terms of service" },
              { href: "/privacy",      Icon: Lock,       label: "Privacy policy" },
            ].map(({ href, Icon, label }) => (
              <Link key={href} href={href} className="flex items-center gap-4 px-5 py-4 hover:bg-ink-50 transition-fast border-b last:border-0 border-ink-100">
                <Icon size={16} className="text-ink-400" />
                <span className="flex-1 text-sm font-semibold text-ink">{label}</span>
                <ChevronRight size={15} className="text-ink-300" />
              </Link>
            ))}
          </div>

          {/* Sign out */}
          <button className="w-full flex items-center justify-center gap-2 h-12 border border-ink-200 text-ink-500 text-sm font-semibold rounded-2xl hover:bg-ink-50 transition-fast">
            <LogOut size={16} />
            Sign out
          </button>

          <p className="text-center text-xs text-ink-300 pb-4">SandLink for Sellers v1.0</p>

        </div>
      </main>

      <SellerNav active="account" />

    </div>
  );
}
