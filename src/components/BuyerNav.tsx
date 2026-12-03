import Link from "next/link";
import { Home, ShoppingBag, Bell, User } from "lucide-react";

const TABS = [
  { href: "/",              Icon: Home,        label: "Home"    },
  { href: "/orders",        Icon: ShoppingBag, label: "Orders"  },
  { href: "/notifications", Icon: Bell,        label: "Alerts"  },
  { href: "/account",       Icon: User,        label: "Account" },
];

export default function BuyerNav({ active }: { active: "home" | "orders" | "notifications" | "account" }) {
  const activeMap: Record<string, typeof active> = {
    "/": "home", "/orders": "orders", "/notifications": "notifications", "/account": "account",
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-ink-200/60 safe-area-inset-bottom">
      <div className="flex items-stretch h-16 max-w-lg mx-auto">
        {TABS.map(({ href, Icon, label }) => {
          const key = activeMap[href];
          const isActive = key === active;
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center justify-center gap-1 transition-fast
                ${isActive ? "text-river" : "text-ink-300 hover:text-ink-500"}`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              <span className={`text-[10px] font-semibold tracking-wide ${isActive ? "text-river" : "text-ink-300"}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
