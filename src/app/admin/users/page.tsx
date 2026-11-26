import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Search, CheckCircle2, AlertTriangle,
  ChevronRight, Package, Shield, XCircle, Phone
} from "lucide-react";

export const metadata: Metadata = { title: "Users" };

type UserStatus = "active" | "suspended";

const USERS: {
  id: string;
  name: string;
  phone: string;
  lga: string;
  ordersPlaced: number;
  ordersDone: number;
  disputes: number;
  joined: string;
  status: UserStatus;
}[] = [
  { id: "u1", name: "Nnamdi Ezenwachi", phone: "+234 802 XXX XXXX", lga: "Abakaliki",  ordersPlaced: 7, ordersDone: 6, disputes: 0, joined: "Oct 2026", status: "active" },
  { id: "u2", name: "Chidi Okonkwo",    phone: "+234 803 XXX XXXX", lga: "Ebonyi",     ordersPlaced: 4, ordersDone: 4, disputes: 0, joined: "Oct 2026", status: "active" },
  { id: "u3", name: "Ifeoma Ani",        phone: "+234 807 XXX XXXX", lga: "Izzi",       ordersPlaced: 3, ordersDone: 2, disputes: 1, joined: "Nov 2026", status: "active" },
  { id: "u4", name: "Sunday Nweke",      phone: "+234 806 XXX XXXX", lga: "Ezza North", ordersPlaced: 5, ordersDone: 5, disputes: 0, joined: "Sep 2026", status: "active" },
  { id: "u5", name: "Obiageli Eze",      phone: "+234 809 XXX XXXX", lga: "Abakaliki",  ordersPlaced: 2, ordersDone: 1, disputes: 0, joined: "Nov 2026", status: "active" },
  { id: "u6", name: "Emeka Okafor",      phone: "+234 801 XXX XXXX", lga: "Abakaliki",  ordersPlaced: 6, ordersDone: 5, disputes: 1, joined: "Sep 2026", status: "suspended" },
];

export default function AdminUsersPage() {
  const active    = USERS.filter((u) => u.status === "active").length;
  const suspended = USERS.filter((u) => u.status === "suspended").length;
  const withDispute = USERS.filter((u) => u.disputes > 0).length;

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
          <Link
            href="/admin"
            className="flex items-center gap-1.5 text-river font-semibold -ml-1 h-10 px-2 rounded-xl hover:bg-river-50 transition-fast"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Admin</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-base font-bold text-ink">Buyers</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-16">
        <div className="page-wrapper max-w-2xl mx-auto space-y-5">

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Active",     value: active,       color: "text-success" },
              { label: "Suspended",  value: suspended,    color: "text-danger" },
              { label: "W/ dispute", value: withDispute,  color: "text-amber-500" },
            ].map((s) => (
              <div key={s.label} className="card p-4 text-center">
                <p className={`text-xl font-black ${s.color} leading-tight`}>{s.value}</p>
                <p className="text-xs text-ink-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              placeholder="Search by name or phone&hellip;"
              className="input pl-10"
            />
          </div>

          {/* Filter chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
            {["All", "Active", "Suspended", "With disputes"].map((f, i) => (
              <button
                key={f}
                className={`flex-shrink-0 h-9 px-4 rounded-full text-sm font-semibold border transition-fast ${
                  i === 0
                    ? "bg-river text-white border-river"
                    : "bg-white text-ink-600 border-ink-200 hover:border-river hover:text-river"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* User list */}
          <div className="space-y-3">
            {USERS.map((u) => (
              <div key={u.id} className="card p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-ink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-black text-ink-500">{u.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-ink">{u.name}</p>
                      {u.status === "suspended" ? (
                        <span className="badge-red">Suspended</span>
                      ) : u.disputes > 0 ? (
                        <span className="badge-orange">{u.disputes} dispute</span>
                      ) : (
                        <span className="badge-green">Active</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5 text-xs text-ink-400">
                      <Phone size={11} />
                      <span>{u.phone}</span>
                      <span>·</span>
                      <span>{u.lga}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1">
                        <Package size={11} className="text-ink-400" />
                        <span className="text-xs text-ink-400">{u.ordersPlaced} orders</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle2 size={11} className="text-success" />
                        <span className="text-xs text-ink-400">{u.ordersDone} done</span>
                      </div>
                      {u.disputes > 0 && (
                        <div className="flex items-center gap-1">
                          <AlertTriangle size={11} className="text-amber-500" />
                          <span className="text-xs text-ink-400">{u.disputes} dispute</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-ink-100 flex items-center justify-between gap-3">
                  <p className="text-xs text-ink-400">Joined {u.joined}</p>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${u.phone}`}
                      className="h-8 px-3 flex items-center gap-1 text-xs font-semibold text-river border border-river-100 bg-river-50 rounded-xl hover:bg-river-100 transition-fast"
                    >
                      <Phone size={12} />
                      Call
                    </a>
                    {u.status === "active" ? (
                      <button className="h-8 px-3 flex items-center gap-1 text-xs font-semibold text-danger border border-red-100 bg-red-50 rounded-xl hover:bg-red-100 transition-fast">
                        <XCircle size={12} />
                        Suspend
                      </button>
                    ) : (
                      <button className="h-8 px-3 flex items-center gap-1 text-xs font-semibold text-success border border-green-100 bg-green-50 rounded-xl hover:bg-green-100 transition-fast">
                        <CheckCircle2 size={12} />
                        Reinstate
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>

    </div>
  );
}
