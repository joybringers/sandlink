import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin, Users, CheckCircle2, AlertTriangle, Phone,
  ChevronRight, Package, Camera, FileText, LogOut, Clock
} from "lucide-react";

export const metadata: Metadata = { title: "Field agent" };

const AGENT = {
  name: "Adaeze Offor",
  area: "Abakaliki LGA",
  id: "AGT-0012",
};

const TASKS = [
  {
    id: "t1",
    type: "verify",
    priority: "urgent",
    label: "Verify new seller",
    sub: "Mama Chioma Sand · Kpirikpiri",
    time: "Before 17:00 today",
    href: "/agent/verify-seller",
  },
  {
    id: "t2",
    type: "dispute",
    priority: "normal",
    label: "Check disputed delivery",
    sub: "Order SL-2026-00799 · Nnamdi Ezenwachi",
    time: "By tomorrow noon",
    href: "/agent/dispute-check",
  },
  {
    id: "t3",
    type: "verify",
    priority: "normal",
    label: "Verify new seller",
    sub: "Nwosu Building Materials · Izzi Road",
    time: "By Friday",
    href: "/agent/verify-seller?id=2",
  },
];

const COMPLETED = [
  { id: "c1", label: "Seller verification — Obinna Sand Supplies", date: "14 Nov" },
  { id: "c2", label: "Dispute check — Order SL-2026-00744",        date: "10 Nov" },
  { id: "c3", label: "Seller verification — Eze Quarry",           date: "05 Nov" },
];

const QUICK_ACTIONS = [
  { href: "/agent/verify-seller", Icon: Users,    label: "Verify a seller",    sub: "Site visit + document check" },
  { href: "/agent/dispute-check", Icon: Package,  label: "Check a dispute",    sub: "On-site inspection" },
  { href: "/agent/photo-report",  Icon: Camera,   label: "Photo report",       sub: "Upload site photos" },
  { href: "/agent/report",        Icon: FileText, label: "Write a report",     sub: "Free-text field report" },
];

export default function AgentPage() {
  const urgent = TASKS.filter((t) => t.priority === "urgent").length;

  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Header */}
      <header className="bg-river px-4 pt-10 pb-6">
        <div className="page-wrapper max-w-sm mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-river-100 text-sm font-medium">{AGENT.id} · {AGENT.area}</p>
              <h1 className="text-white text-2xl font-bold mt-0.5">{AGENT.name}</h1>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-river-700 flex items-center justify-center relative">
              <MapPin size={22} className="text-white" />
              {urgent > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-danger rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {urgent}
                </span>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { label: "Open tasks", value: String(TASKS.length) },
              { label: "Done this week", value: "2" },
              { label: "Done this month", value: "9" },
            ].map((s) => (
              <div key={s.label} className="bg-river-700/60 rounded-2xl p-3 text-center">
                <p className="text-white text-xl font-bold">{s.value}</p>
                <p className="text-river-200 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-24">
        <div className="page-wrapper max-w-sm mx-auto space-y-6">

          {/* Open tasks */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-3">Open tasks</h2>
            <div className="space-y-3">
              {TASKS.map((t) => (
                <Link
                  key={t.id}
                  href={t.href}
                  className="card-hover block p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      t.priority === "urgent" ? "bg-red-50" : "bg-river-50"
                    }`}>
                      {t.type === "verify" ? (
                        <Users size={18} className={t.priority === "urgent" ? "text-danger" : "text-river"} />
                      ) : (
                        <Package size={18} className={t.priority === "urgent" ? "text-danger" : "text-river"} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-base font-bold text-ink">{t.label}</p>
                        {t.priority === "urgent" && (
                          <span className="badge-red text-xs flex-shrink-0">Urgent</span>
                        )}
                      </div>
                      <p className="text-sm text-ink-500 mt-0.5 truncate">{t.sub}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-ink-400">
                      <Clock size={12} />
                      {t.time}
                    </div>
                    <div className="flex items-center gap-1 text-sm font-semibold text-river">
                      Start
                      <ChevronRight size={14} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Quick actions */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-3">Quick actions</h2>
            <div className="grid grid-cols-2 gap-3">
              {QUICK_ACTIONS.map((a) => (
                <Link
                  key={a.href}
                  href={a.href}
                  className="card-hover p-4 flex flex-col gap-2"
                >
                  <div className="w-10 h-10 bg-river-50 rounded-xl flex items-center justify-center">
                    <a.Icon size={18} className="text-river" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">{a.label}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{a.sub}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Completed */}
          <section>
            <h2 className="text-lg font-bold text-ink mb-3">Recently completed</h2>
            <div className="card divide-y divide-ink-100">
              {COMPLETED.map((c) => (
                <div key={c.id} className="px-5 py-4 flex items-center gap-3">
                  <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={16} className="text-success" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">{c.label}</p>
                    <p className="text-xs text-ink-400">{c.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Help + sign out */}
          <div className="card divide-y divide-ink-100">
            <a
              href="tel:+2348000000000"
              className="flex items-center gap-3 px-5 py-4 hover:bg-ink-50 transition-fast"
            >
              <Phone size={16} className="text-ink-400" />
              <span className="text-base font-semibold text-ink flex-1">Call operations</span>
              <ChevronRight size={14} className="text-ink-300" />
            </a>
            <Link
              href="/sign-in"
              className="flex items-center gap-3 px-5 py-4 hover:bg-ink-50 transition-fast"
            >
              <LogOut size={16} className="text-ink-400" />
              <span className="text-base font-semibold text-ink flex-1">Sign out</span>
              <ChevronRight size={14} className="text-ink-300" />
            </Link>
          </div>

          <div className="flex items-center gap-2 justify-center pb-4">
            <AlertTriangle size={14} className="text-ink-300" />
            <p className="text-xs text-ink-400">
              All site visits must be reported by 17:00 on the same day.
            </p>
          </div>

        </div>
      </main>

    </div>
  );
}
