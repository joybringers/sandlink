import Link from "next/link";
import { TrendingUp, Package, List, Wallet, User } from "lucide-react";

type ActiveTab = "dashboard" | "orders" | "listings" | "payouts" | "account";

const TABS: { href: string; Icon: typeof Package; label: string; key: ActiveTab }[] = [
  { href: "/seller/dashboard", Icon: TrendingUp, label: "Home",     key: "dashboard" },
  { href: "/seller/orders",    Icon: Package,    label: "Orders",   key: "orders"    },
  { href: "/seller/listings",  Icon: List,       label: "Listings", key: "listings"  },
  { href: "/seller/payouts",   Icon: Wallet,     label: "Payouts",  key: "payouts"   },
  { href: "/seller/account",   Icon: User,       label: "Account",  key: "account"   },
];

export default function SellerNav({ active }: { active: ActiveTab }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-ink-200/60">
      <div className="page-wrapper max-w-2xl mx-auto flex">
        {TABS.map(({ href, Icon, label, key }) => {
          const isActive = key === active;
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-fast ${
                isActive ? "text-river" : "text-ink-300 hover:text-ink-500"
              }`}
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
