"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  compact = false,
  ariaLabel = "Quantité",
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  compact?: boolean;
  ariaLabel?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center border border-border bg-background/50",
        compact ? "h-8" : "h-10",
      )}
      role="group"
      aria-label={ariaLabel}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Diminuer"
        className="grid h-full place-items-center px-2.5 text-muted-foreground transition-colors hover:text-primary disabled:opacity-30"
      >
        <Minus className="size-3.5" />
      </button>
      <span
        aria-live="polite"
        className="min-w-7 text-center text-sm font-semibold tabular-nums"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Augmenter"
        className="grid h-full place-items-center px-2.5 text-muted-foreground transition-colors hover:text-primary disabled:opacity-30"
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
