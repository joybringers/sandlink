"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Mountain, Waves, Layers, ChevronRight, AlertCircle, Loader2 } from "lucide-react";
import SellerNav from "@/components/SellerNav";

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

type SandType = "SHARP" | "PLASTER" | "FILLING";

const SAND_META: Record<SandType, { label: string; igbo: string; Icon: typeof Mountain }> = {
  SHARP:   { label: "Sharp Sand",   igbo: "Nkume Oji", Icon: Mountain },
  PLASTER: { label: "Plaster Sand", igbo: "Nkume Ede", Icon: Waves    },
  FILLING: { label: "Filling Sand", igbo: "Nkume Olu", Icon: Layers   },
};

type Listing = {
  id: string;
  sandType: SandType;
  price5t: number;
  price10t: number;
  available: boolean;
};

export default function SellerListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    fetch("/api/seller/listings")
      .then((r) => r.json())
      .then((d) => setListings(d.listings ?? []))
      .catch(() => setListings([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-cream">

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
            <h1 className="text-base font-bold text-ink">My listings</h1>
          </div>
          <Link
            href="/seller/listings/new"
            className="flex items-center gap-1.5 h-9 px-4 bg-river text-white text-sm font-semibold rounded-xl hover:bg-river-700 transition-fast"
          >
            <Plus size={15} />
            Add
          </Link>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper mx-auto space-y-4">

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 size={24} className="animate-spin text-river" />
            </div>
          ) : listings.length === 0 ? (
            <div className="text-center py-12">
              <Mountain size={28} className="text-ink-200 mx-auto mb-3" />
              <p className="text-sm font-semibold text-ink">No listings yet</p>
              <p className="text-xs text-ink-400 mt-1">Add your first sand listing to start receiving orders.</p>
            </div>
          ) : (
            listings.map((l) => {
              const meta = SAND_META[l.sandType];
              const Icon = meta.Icon;
              return (
                <Link
                  key={l.id}
                  href={`/seller/listings/${l.id}/edit`}
                  className="card-hover flex items-stretch gap-0 overflow-hidden"
                >
                  <div className={`w-1.5 flex-shrink-0 ${l.available ? "bg-success" : "bg-ink-200"}`} />
                  <div className="flex items-start gap-4 p-4 flex-1">
                    <div className="w-11 h-11 bg-river-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-river" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-ink">{meta.label}</p>
                        <span className={l.available ? "badge-green" : "badge-gray"}>
                          {l.available ? "Active" : "Paused"}
                        </span>
                      </div>
                      <p className="text-xs text-ink-400 mt-0.5">{meta.igbo}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3">
                        <div>
                          <p className="text-xs text-ink-400">5T load</p>
                          <p className="text-sm font-bold text-ink">{fmt(Number(l.price5t))}</p>
                        </div>
                        <div>
                          <p className="text-xs text-ink-400">10T load</p>
                          <p className="text-sm font-bold text-ink">{fmt(Number(l.price10t))}</p>
                        </div>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-ink-300 flex-shrink-0 mt-1" />
                  </div>
                </Link>
              );
            })
          )}

          <Link
            href="/seller/listings/new"
            className="flex items-center gap-3 p-4 rounded-2xl border-2 border-dashed border-ink-200 hover:border-river hover:bg-river-50/30 transition-fast"
          >
            <div className="w-11 h-11 bg-ink-50 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Plus size={20} className="text-ink-400" />
            </div>
            <div>
              <p className="text-sm font-bold text-ink">Add a sand type</p>
              <p className="text-xs text-ink-400 mt-0.5">List another type of sand you sell.</p>
            </div>
          </Link>

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-river-50 border border-river-100">
            <AlertCircle size={13} className="text-river flex-shrink-0 mt-0.5" />
            <p className="text-xs text-ink-600 leading-relaxed">
              Paused listings are hidden from buyers and cannot receive new orders. You can reactivate them at any time.
            </p>
          </div>

        </div>
      </main>

      <SellerNav active="listings" />
    </div>
  );
}
