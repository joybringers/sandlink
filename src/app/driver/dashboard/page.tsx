"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Truck, Package, CheckCircle2, Wallet, User,
  MapPin, ChevronRight, Bell, Loader2
} from "lucide-react";

function fmt(n: number) { return "₦" + n.toLocaleString("en-NG"); }

type Delivery = {
  id: string;
  status: string;
  driverFee: number;
  createdAt: string;
  order: {
    reference: string;
    deliveryAddress: string;
    deliveryLga: string;
    items: { listing: { sandType: string; seller: { businessName: string; lga: string } }; loadType: string; quantity: number }[];
  };
};

function sandLabel(d: Delivery): string {
  if (!d.order.items?.length) return "—";
  const type = d.order.items[0]?.listing?.sandType ?? "";
  const labels: Record<string, string> = { SHARP: "Sharp Sand", PLASTER: "Plaster Sand", FILLING: "Filling Sand" };
  const loads = d.order.items.map((i) => `${i.quantity}×${i.loadType}`).join(" + ");
  return `${labels[type] ?? type} · ${loads}`;
}

export default function DriverDashboardPage() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    fetch("/api/driver/deliveries")
      .then((r) => r.json())
      .then((d) => setDeliveries(d.deliveries ?? []))
      .catch(() => setDeliveries([]))
      .finally(() => setLoading(false));
  }, []);

  const active   = deliveries.filter((d) => ["ASSIGNED", "IN_TRANSIT"].includes(d.status));
  const done     = deliveries.filter((d) => ["DELIVERED", "COMPLETED"].includes(d.status));
  const todayEarnings = done
    .filter((d) => new Date(d.createdAt).toDateString() === new Date().toDateString())
    .reduce((s, d) => s + Number(d.driverFee), 0);
  const monthEarnings = done.reduce((s, d) => s + Number(d.driverFee), 0);

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* River header */}
      <header className="bg-river px-4 pt-10 pb-6">
        <div className="page-wrapper max-w-2xl mx-auto flex items-start justify-between gap-3">
          <div>
            <p className="text-river-100 text-xs font-semibold uppercase tracking-wider">Driver</p>
            <h1 className="text-white text-xl font-bold mt-0.5">My dashboard</h1>
          </div>
          <Link href="/notifications" className="mt-1">
            <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center">
              <Bell size={18} className="text-white" />
            </div>
          </Link>
        </div>

        <div className="page-wrapper max-w-2xl mx-auto mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "deliveries today", value: String(done.filter((d) => new Date(d.createdAt).toDateString() === new Date().toDateString()).length) },
            { label: "earnings today",   value: fmt(todayEarnings)  },
            { label: "earnings month",   value: fmt(monthEarnings)  },
          ].map((s, i) => (
            <div key={i} className="bg-white/10 rounded-xl p-3 text-center">
              <p className="text-white font-bold text-sm leading-tight">{s.value}</p>
              <p className="text-river-200 text-xs mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-28 space-y-5">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 size={24} className="animate-spin text-river" />
            </div>
          ) : (
            <>
              {/* Active deliveries */}
              <section>
                <h2 className="text-base font-bold text-ink mb-3">Active delivery</h2>
                {active.length === 0 ? (
                  <div className="card p-8 text-center">
                    <Truck size={26} className="text-ink-200 mx-auto mb-3" />
                    <p className="text-sm font-semibold text-ink">No active deliveries</p>
                    <p className="text-xs text-ink-400 mt-1">You will be notified when you are assigned a delivery.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {active.map((d) => {
                      const seller = d.order.items[0]?.listing?.seller;
                      return (
                        <Link key={d.id} href={`/driver/delivery/${d.id}`} className="card-hover block p-5">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center flex-shrink-0">
                              <Truck size={18} className="text-river" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <p className="text-sm font-bold text-ink">{d.order.reference}</p>
                                <span className="badge-blue">{d.status === "IN_TRANSIT" ? "En route" : "Assigned"}</span>
                              </div>
                              <p className="text-sm text-ink-500 mt-0.5">{sandLabel(d)}</p>
                            </div>
                          </div>
                          <div className="space-y-2.5">
                            <div className="flex items-start gap-2.5">
                              <div className="w-5 h-5 mt-0.5 flex-shrink-0 flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-river" />
                              </div>
                              <div>
                                <p className="text-xs text-ink-400">Pick up from</p>
                                <p className="text-sm font-semibold text-ink">{seller?.businessName ?? ""}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-2.5">
                              <MapPin size={16} className="text-danger flex-shrink-0 mt-0.5" />
                              <div>
                                <p className="text-xs text-ink-400">Deliver to</p>
                                <p className="text-sm font-semibold text-ink">{d.order.deliveryAddress}</p>
                              </div>
                            </div>
                          </div>
                          <div className="mt-4 pt-4 border-t border-ink-100 flex items-center justify-between gap-3">
                            <div>
                              <p className="text-xs text-ink-400">Your earnings</p>
                              <p className="text-base font-bold text-success">{fmt(Number(d.driverFee))}</p>
                            </div>
                            <ChevronRight size={15} className="text-ink-300" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Recent completed */}
              {done.length > 0 && (
                <section>
                  <h2 className="text-base font-bold text-ink mb-3">Recent deliveries</h2>
                  <div className="space-y-2">
                    {done.slice(0, 3).map((d) => (
                      <div key={d.id} className="card flex items-center gap-4 p-4">
                        <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 size={18} className="text-success" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-ink">{d.order.reference}</p>
                          <p className="text-xs text-ink-400 mt-0.5">{sandLabel(d)} &middot; {d.order.deliveryLga}</p>
                        </div>
                        <p className="text-sm font-bold text-success flex-shrink-0">{fmt(Number(d.driverFee))}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}

        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-ink-200/60">
        <div className="page-wrapper max-w-2xl mx-auto flex">
          {[
            { href: "/driver/dashboard",   Icon: Truck,        label: "Home",     active: true  },
            { href: "/driver/delivery/active", Icon: Package,  label: "Delivery", active: false },
            { href: "/driver/deliveries",  Icon: CheckCircle2, label: "History",  active: false },
            { href: "/driver/earnings",    Icon: Wallet,       label: "Earnings", active: false },
            { href: "/driver/account",     Icon: User,         label: "Account",  active: false },
          ].map((n) => (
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
