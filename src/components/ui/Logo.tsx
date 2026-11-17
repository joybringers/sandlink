"use client";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "dark" | "light" | "mark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: { h: 28, textClass: "text-xl" },
  md: { h: 36, textClass: "text-2xl" },
  lg: { h: 48, textClass: "text-3xl" },
};

export function Logo({ variant = "dark", size = "md", className }: LogoProps) {
  const { h, textClass } = sizes[size];
  const textColor = variant === "light" ? "text-white" : "text-river";
  const markColor = variant === "light" ? "#FFFFFF" : "#154880";
  const subColor  = variant === "light" ? "rgba(255,255,255,0.7)" : "#C8954C";

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {/* Icon mark: two linked rings with a dune line */}
      <svg
        width={h}
        height={h}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Left ring */}
        <circle cx="18" cy="20" r="10" stroke={markColor} strokeWidth="3.5" fill="none" />
        {/* Right ring â€” linked */}
        <circle cx="30" cy="20" r="10" stroke={markColor} strokeWidth="3.5" fill="none" />
        {/* Dune line */}
        <path
          d="M6 34 Q12 28 18 32 Q24 36 30 32 Q36 28 42 34"
          stroke={subColor}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {variant !== "mark" && (
        <span className={cn("font-bold tracking-tight", textClass, textColor)}>
          Sand<span style={{ color: subColor }}>Link</span>
        </span>
      )}
    </div>
  );
}
