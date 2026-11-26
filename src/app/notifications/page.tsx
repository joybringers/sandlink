import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft, Package, Truck, AlertTriangle,
  CheckCircle2, Bell, Info, Star
} from "lucide-react";

export const metadata: Metadata = { title: "Notifications" };

type NotifType = "order" | "delivery" | "dispute" | "review" | "system";

const ICON_MAP: Record<NotifType, { Icon: typeof Bell; bg: string; color: string }> = {
  order:    { Icon: Package,       bg: "bg-river-50",  color: "text-river" },
  delivery: { Icon: Truck,         bg: "bg-green-50",  color: "text-success" },
  dispute:  { Icon: AlertTriangle, bg: "bg-amber-50",  color: "text-amber-500" },
  review:   { Icon: Star,          bg: "bg-ochre/10",  color: "text-ochre" },
  system:   { Icon: Info,          bg: "bg-ink-50",    color: "text-ink-400" },
};

const NOTIFICATIONS: {
  id: string;
  type: NotifType;
  title: string;
  body: string;
  time: string;
  read: boolean;
  href: string;
}[] = [
  {
    id: "n1", type: "order",
    title: "New order placed",
    body: "Order SL-2026-00831 for 2 loads of Sharp Sand.",
    time: "2 min ago", read: false,
    href: "/seller/orders/SL-2026-00831",
  },
  {
    id: "n2", type: "delivery",
    title: "Delivery confirmed",
    body: "Order SL-2026-00819 was confirmed by the buyer. Payment released.",
    time: "1 hr ago", read: false,
    href: "/seller/orders/SL-2026-00819",
  },
  {
    id: "n3", type: "dispute",
    title: "Dispute raised",
    body: "Buyer has raised a dispute on order SL-2026-00812. Payment is held.",
    time: "3 hrs ago", read: false,
    href: "/dispute/D-049",
  },
  {
    id: "n4", type: "review",
    title: "New review received",
    body: "A buyer left a 5-star review for order SL-2026-00805.",
    time: "Yesterday", read: true,
    href: "/seller/account",
  },
  {
    id: "n5", type: "order",
    title: "Order accepted",
    body: "You accepted order SL-2026-00798. Driver assignment in progress.",
    time: "Yesterday", read: true,
    href: "/seller/orders/SL-2026-00798",
  },
  {
    id: "n6", type: "system",
    title: "Profile verified",
    body: "Your documents have been reviewed and your account is now verified.",
    time: "2 days ago", read: true,
    href: "/seller/account",
  },
  {
    id: "n7", type: "delivery",
    title: "Driver assigned",
    body: "A driver has been matched for order SL-2026-00791.",
    time: "3 days ago", read: true,
    href: "/seller/orders/SL-2026-00791",
  },
];

const unreadCount = NOTIFICATIONS.filter((n) => !n.read).length;

export default function NotificationsPage() {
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
          </Link>
          <div className="flex-1 flex items-center gap-2">
            <h1 className="text-base font-bold text-ink">Notifications</h1>
            {unreadCount > 0 && (
              <span className="badge-blue">{unreadCount} new</span>
            )}
          </div>
          <button className="text-xs font-semibold text-river hover:underline">
            Mark all read
          </button>
        </div>
      </header>

      <main className="flex-1 pb-8">
        <div className="page-wrapper max-w-2xl mx-auto">

          {NOTIFICATIONS.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center px-4">
              <div className="w-16 h-16 bg-ink-50 rounded-full flex items-center justify-center mb-4">
                <Bell size={24} className="text-ink-300" />
              </div>
              <p className="text-base font-bold text-ink">No notifications</p>
              <p className="text-sm text-ink-400 mt-1">You are all caught up.</p>
            </div>
          ) : (
            <div className="divide-y divide-ink-100">
              {NOTIFICATIONS.map((n) => {
                const cfg = ICON_MAP[n.type];
                const Icon = cfg.Icon;
                return (
                  <Link
                    key={n.id}
                    href={n.href}
                    className={`flex items-start gap-4 px-4 py-4 hover:bg-ink-50 transition-fast ${
                      !n.read ? "bg-river-50/40" : "bg-white"
                    }`}
                  >
                    <div className={`w-10 h-10 ${cfg.bg} rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Icon size={18} className={cfg.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className={`text-sm leading-tight ${n.read ? "font-semibold text-ink" : "font-bold text-ink"}`}>
                          {n.title}
                        </p>
                        {!n.read && <div className="w-2 h-2 rounded-full bg-river flex-shrink-0 mt-1" />}
                      </div>
                      <p className="text-xs text-ink-500 mt-1 leading-relaxed">{n.body}</p>
                      <p className="text-xs text-ink-300 mt-1.5">{n.time}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

        </div>
      </main>

    </div>
  );
}
