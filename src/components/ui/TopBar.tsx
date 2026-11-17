"use client";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

interface TopBarProps {
  back?: { href: string; label?: string };
  title?: string;
  step?: { current: number; total: number };
  lang?: "en" | "ig";
  onLangToggle?: () => void;
  variant?: "default" | "transparent";
  className?: string;
}

export function TopBar({
  back,
  title,
  step,
  lang = "en",
  onLangToggle,
  variant = "default",
  className,
}: TopBarProps) {
  const bg = variant === "transparent" ? "bg-transparent" : "bg-cream/90 backdrop-blur-md border-b border-ink-200/30";

  return (
    <header className={cn("sticky top-0 z-40 w-full", bg, className)}>
      <div className="page-wrapper flex items-center h-16 gap-3">
        {/* Left: back or logo */}
        {back ? (
          <Link
            href={back.href}
            className="flex items-center gap-1.5 text-river font-semibold text-base -ml-1 min-w-[44px] min-h-[44px] justify-start"
            aria-label={back.label ?? "Go back"}
          >
            <ArrowLeft size={22} strokeWidth={2.5} />
            <span className="hidden sm:block">{back.label ?? "Back"}</span>
          </Link>
        ) : (
          <Link href="/" aria-label="SandLink home">
            <Logo size="sm" />
          </Link>
        )}

        {/* Centre: title or step */}
        <div className="flex-1 text-center">
          {step && (
            <span className="text-sm text-ink-400 font-medium">
              Step {step.current} of {step.total}
            </span>
          )}
          {title && !step && (
            <span className="text-base font-semibold text-ink truncate">{title}</span>
          )}
        </div>

        {/* Right: lang toggle + help */}
        <div className="flex items-center gap-1">
          {onLangToggle && (
            <button
              onClick={onLangToggle}
              className="h-10 px-3 rounded-xl text-sm font-semibold text-river hover:bg-river-50 transition-fast"
              aria-label="Switch language"
            >
              {lang === "en" ? "Igbo" : "English"}
            </button>
          )}
          <Link
            href="/help"
            className="h-10 w-10 flex items-center justify-center rounded-xl hover:bg-ink-100 transition-fast text-ink-600"
            aria-label="Help and call us"
          >
            <Phone size={18} />
          </Link>
        </div>
      </div>
    </header>
  );
}
