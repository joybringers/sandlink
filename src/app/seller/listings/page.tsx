import type { Metadata } from "next";
import Link from "next/link";
import {
  Plus, ChevronRight, TrendingUp, Package,
  LayoutDashboard, List, Wallet, User
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "My listings" };

const LISTINGS = [
  {
    id: "1",
    name: "Sharp Sand (Quarry)",
    sandType: "Sharp Sand",
    price5T: 18500,
    price10T: 32000,
    stock: "Available",
    orders: 142,
    active: true,
  },
  {
    id: "2",
    name: "Plaster Sand",
    sandType: "Plaster Sand",
    price5T: 14000,
    price10T: 24000,
    stock: "Available",
    orders: 54,
    active: true,
  },
  {
    id: "3",
    name: "Filling Sand",
    sandType: "Filling Sand",
    price5T: null,
    price10T: null,
    stock: "On request",
    orders: 23,
    active: false,
  },
];

function fmt(n: number) {
  return "₦" + n.toLocaleString("en-NG");
}

const NAV = [
  { href: "/seller/dashboard", label: "Dashboard", Icon: LayoutDashboard, active: false },
  { href: "/seller/orders",    label: "Orders",    Icon: Package,          active: false },
  { href: "/seller/listings",  label: "Listings",  Icon: List,             active: true  },
  { href: "/seller/payouts",   label: "Payouts",   Icon: Wallet,           active: false },
  { href: "/seller/account",   label: "Account",   Icon: User,             active: false },
];

export default function SellerListingsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream pb-24">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-ink-200/30">
        <div className="page-wrapper flex items-center justify-between h-16">
          <Logo size="sm" />
          <Link
            href="/seller/listings/new"
            className="flex items-center gap-2 h-10 px-5 bg-river text-white text-sm font-semibold rounded-xl hover:bg-river-800 transition-fast"
          >
            <Plus size={18} />
            Add listing
          </Link>
        </div>
      </header>

      <main className="flex-1 px-4 py-6">
        <div className="page-wrapper space-y-5">

          <div>
            <h1 className="text-2xl font-bold text-ink">My listings</h1>
            <p className="text-ink-500 text-sm mt-1">{LISTINGS.length} listings</p>
          </div>

          <div className="space-y-4">
            {LISTINGS.map((l) => (
              <Link
                key={l.id}
                href={`/seller/listings/${l.id}`}
                className="card-hover block"
              >
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-bold text-ink">{l.name}</h2>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                          l.active ? "bg-green-100 text-green-700" : "bg-ink-100 text-ink-500"
                        }`}>
                          {l.active ? "Active" : "Paused"}
                        </span>
                      </div>
                      <p className="text-sm text-ink-500 mt-0.5">{l.sandType}</p>
                    </div>
                    <ChevronRight size={20} className="text-ink-300 flex-shrink-0 mt-1" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-ink-50 rounded-xl p-3">
                      <p className="text-xs text-ink-400 mb-1">5 tonne truck</p>
                      <p className="font-bold text-ink">
                        {l.price5T ? fmt(l.price5T) : "On request"}
                        {l.price5T && <span className="text-xs font-normal text-ink-400 ml-1">/ load</span>}
                      </p>
                    </div>
                    <div className="bg-ink-50 rounded-xl p-3">
                      <p className="text-xs text-ink-400 mb-1">10 tonne truck</p>
                      <p className="font-bold text-ink">
                        {l.price10T ? fmt(l.price10T) : "On request"}
                        {l.price10T && <span className="text-xs font-normal text-ink-400 ml-1">/ load</span>}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-ink-100 text-sm text-ink-500">
                    <div className="flex items-center gap-1.5">
                      <Package size={14} />
                      <span>{l.orders} orders</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <TrendingUp size={14} />
                      <span>{l.stock}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Add listing prompt */}
          <Link
            href="/seller/listings/new"
            className="card border-2 border-dashed border-ink-200 p-6 flex flex-col items-center gap-3 text-center
                       hover:border-river-300 hover:bg-river-50/30 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-river-50 flex items-center justify-center">
              <Plus size={24} className="text-river" />
            </div>
            <div>
              <p className="text-base font-bold text-ink">Add a new listing</p>
              <p className="text-sm text-ink-500">List another sand type or quarry location</p>
            </div>
          </Link>

        </div>
      </main>

      {/* Bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-ink-200/60 z-50">
        <div className="page-wrapper flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-fast ${
                n.active ? "text-river" : "text-ink-400 hover:text-ink-600"
              }`}
            >
              <n.Icon size={22} strokeWidth={n.active ? 2.5 : 2} />
              {n.label}
            </Link>
          ))}
        </div>
      </nav>

    </div>
  );
}
