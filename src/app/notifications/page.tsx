import type { Metadata } from "next";
import Link from "next/link";
import {
  Package, Truck, AlertTriangle,
  CheckCircle2, Bell, Info, Shield
} from "lucide-react";
import BuyerNav from "@/components/BuyerNav";

export const metadata: Metadata = { title: "Notifications" };

type NotifType = "order" | "delivery" | "dispute" | "payment" | "system";

const ICON_MAP: Record<NotifType, { Icon: typeof Bell; bg: string; color: string }> = {
  order:    { Icon: Package,       bg: "bg-river-50",  color: "text-river"      },
  delivery: { Icon: Truck,         bg: "bg-green-50",  color: "text-success"    },
  dispute:  { Icon: AlertTriangle, bg: "bg-amber-50",  color: "text-amber-500"  },
  payment:  { Icon: Shield,        bg: "bg-river-50",  color: "text-river"      },
  system:   { Icon: Info,          bg: "bg-ink-50",    color: "text-ink-400"    },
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
    title: "Order accepted",
    body: "Obinna Sand Supplies accepted your order SL-2026-00848. A driver is being assigned.",
    time: "2 min ago", read: false,
    href: "/order/tracking",
  },
  {
    id: "n2", type: "delivery",
    title: "Driver on the way",
    body: "Your driver Emeka has picked up your sand and is heading to Kpirikpiri, Abakaliki.",
    time: "10 min ago", read: false,
    href: "/order/tracking",
  },
  {
    id: "n3", type: "payment",
    title: "Payment released",
    body: "You confirmed delivery of order SL-2026-00831. ₦42,000 released to the seller.",
    time: "2 days ago", read: false,
    href: "/orders",
  },
  {
    id: "n4", type: "dispute",
    title: "Dispute update",
    body: "Your dispute on order SL-2026-00812 is under review. We will get back to you within 24 hours.",
    time: "3 days ago", read: true,
    href: "/orders",
  },
  {
    id: "n5", type: "delivery",
    title: "Delivery confirmed",
    body: "Order SL-2026-00794 delivered and confirmed. Thank you for using SandLink.",
    time: "1 week ago", read: true,
    href: "/orders",
  },
  {
    id: "n6", type: "order",
    title: "Order placed",
    body: "Your order SL-2026-00763 from Nwosu Building Materials has been sent to the seller.",
    time: "2 weeks ago", read: true,
    href: "/orders",
  },
  {
    id: "n7", type: "system",
    title: "Welcome to SandLink",
    body: "Your account is active. You can now order sand from verified sellers across Ebonyi State.",
    time: "Oct 2026", read: true,
    href: "/",
  },
];

const unreadCount = NOTIFICATIONS.filter((n) => !n.read).length;

export default function NotificationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">

      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-ink-200/40">
        <div className="page-wrapper flex items-center gap-3 h-16">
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

      <main className="flex-1 pb-24">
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

      <BuyerNav active="notifications" />

    </div>
  );
}
