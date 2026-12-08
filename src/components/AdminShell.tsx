"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Package, Truck, ShoppingCart, Users,
  AlertTriangle, BarChart2, Settings, LogOut, Menu,
} from "lucide-react";

type NavLink = { name: string; href: string; icon: React.ReactNode };
type NavSection = { label: string | null; links: NavLink[] };

const NAV: NavSection[] = [
  {
    label: null,
    links: [{ name: "Dashboard", href: "/admin/dashboard", icon: <LayoutDashboard size={16} /> }],
  },
  {
    label: "Marketplace",
    links: [
      { name: "Sellers",  href: "/admin/sellers",  icon: <Package size={16} /> },
      { name: "Drivers",  href: "/admin/drivers",  icon: <Truck size={16} /> },
      { name: "Orders",   href: "/admin/orders",   icon: <ShoppingCart size={16} /> },
      { name: "Buyers",   href: "/admin/users",    icon: <Users size={16} /> },
    ],
  },
  {
    label: "Operations",
    links: [
      { name: "Disputes", href: "/admin/disputes", icon: <AlertTriangle size={16} /> },
      { name: "Reports",  href: "/admin/reports",  icon: <BarChart2 size={16} /> },
    ],
  },
  {
    label: "Account",
    links: [{ name: "Settings", href: "/admin/settings", icon: <Settings size={16} /> }],
  },
];

function isActive(href: string, path: string) {
  return href === path || (href !== "/admin" && path.startsWith(href));
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const activeLink = NAV.flatMap((s) => s.links).find((l) => isActive(l.href, pathname));

  return (
    <div className="flex min-h-screen bg-[#f4f7fa]">

      {/* ── Sidebar ── */}
      <aside
        className={[
          "fixed top-0 left-0 bottom-0 w-[260px] bg-[#071428] flex flex-col z-30",
          "transition-transform duration-[250ms] ease-in-out",
          "max-lg:-translate-x-full",
          open ? "max-lg:translate-x-0" : "",
        ].join(" ")}
      >
        {/* Brand */}
        <div className="px-6 pt-7 pb-5 flex flex-col gap-1.5" style={{ borderBottom: "0.5px solid rgba(255,255,255,0.08)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-dark.svg" alt="SandLink" width={136} height={28} className="block" />
          <span className="text-[#C8954C] text-[0.68rem] font-bold tracking-[0.12em] uppercase">Admin Panel</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-3.5">
          {NAV.map((section) => (
            <div key={section.label ?? "top"} className="flex flex-col gap-0.5">
              {section.label && (
                <span className="px-3.5 pb-1 text-[0.66rem] font-bold tracking-[0.1em] uppercase text-[#5a7fa8]">
                  {section.label}
                </span>
              )}
              {section.links.map((link) => {
                const act = isActive(link.href, pathname);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={[
                      "flex items-center gap-3 px-3.5 py-2.5 rounded-[0.45rem] text-[0.88rem] font-semibold transition-colors",
                      act
                        ? "bg-river text-white"
                        : "text-[#a8c5e8] hover:bg-white/[0.06] hover:text-white",
                    ].join(" ")}
                  >
                    <span className="w-[1.1rem] flex-shrink-0 flex items-center justify-center">{link.icon}</span>
                    {link.name}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-3 pb-6 pt-4 flex flex-col gap-1" style={{ borderTop: "0.5px solid rgba(255,255,255,0.08)" }}>
          <button className="flex items-center gap-3 px-3.5 py-2.5 rounded-[0.45rem] text-[0.85rem] font-semibold text-[#f4a8a8] hover:bg-red-500/10 hover:text-white transition-colors w-full text-left">
            <LogOut size={15} className="flex-shrink-0" />
            Logout
          </button>
        </div>
      </aside>

      {/* Overlay (mobile) */}
      {open && (
        <div
          className="fixed inset-0 z-[25] lg:hidden"
          style={{ background: "rgba(13,42,78,0.5)" }}
          onClick={() => setOpen(false)}
        />
      )}

      {/* ── Main area ── */}
      <div className="flex-1 lg:ml-[260px] flex flex-col min-h-screen overflow-x-hidden">

        {/* Topbar */}
        <header
          className="sticky top-0 z-10 bg-white flex items-center gap-4 px-7 py-[1.1rem]"
          style={{ borderBottom: "0.5px solid #e2e8f0" }}
        >
          <button
            className="lg:hidden text-[#071428] p-1 cursor-pointer bg-transparent border-none"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <Menu size={20} />
          </button>
          <h1 className="flex-1 text-[1.15rem] font-black text-[#071428] m-0 leading-tight">
            {activeLink?.name ?? "Admin"}
          </h1>
          <span className="text-[0.85rem] text-[#64748b] font-semibold">Admin</span>
        </header>

        {/* Content */}
        <div className="flex-1">
          {children}
        </div>
      </div>
    </div>
  );
}
