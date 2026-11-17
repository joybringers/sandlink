"use client";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const ORDER_STEPS = [
  { key: "placed",    label: "Placed & paid" },
  { key: "accepted",  label: "Accepted" },
  { key: "on_way",    label: "On the way" },
  { key: "delivered", label: "Delivered" },
  { key: "done",      label: "Done" },
] as const;

type StepKey = typeof ORDER_STEPS[number]["key"];

interface OrderStepsProps {
  current: StepKey;
  className?: string;
}

const stepIndex = (key: StepKey) => ORDER_STEPS.findIndex(s => s.key === key);

export function OrderSteps({ current, className }: OrderStepsProps) {
  const ci = stepIndex(current);

  return (
    <div className={cn("w-full", className)}>
      <ol className="flex items-start gap-0" role="list">
        {ORDER_STEPS.map((step, i) => {
          const done    = i < ci;
          const active  = i === ci;
          const upcoming = i > ci;
          const last    = i === ORDER_STEPS.length - 1;

          return (
            <li key={step.key} className="flex-1 flex flex-col items-center">
              <div className="flex items-center w-full">
                {/* Connector left */}
                <div
                  className={cn(
                    "flex-1 h-0.5",
                    i === 0 ? "invisible" : done || active ? "bg-river" : "bg-ink-200"
                  )}
                />
                {/* Circle */}
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold transition-all",
                    done    && "bg-river text-white",
                    active  && "bg-river text-white ring-4 ring-river-200",
                    upcoming && "bg-ink-100 text-ink-400"
                  )}
                  aria-current={active ? "step" : undefined}
                >
                  {done ? <Check size={16} strokeWidth={3} /> : i + 1}
                </div>
                {/* Connector right */}
                <div
                  className={cn(
                    "flex-1 h-0.5",
                    last ? "invisible" : done ? "bg-river" : "bg-ink-200"
                  )}
                />
              </div>
              <span
                className={cn(
                  "mt-2 text-2xs text-center leading-tight px-0.5",
                  active  ? "text-river font-semibold" : "",
                  done    ? "text-river-600 font-medium" : "",
                  upcoming ? "text-ink-400" : ""
                )}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
