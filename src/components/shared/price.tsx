import { formatDZD, formatDiscount } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ProductPrice({
  price,
  oldPrice,
  demoLabel,
  size = "md",
  className,
}: {
  price: number;
  oldPrice?: number;
  demoLabel: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const discount = oldPrice ? formatDiscount(oldPrice, price) : 0;

  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span
          className={cn(
            "font-extrabold tracking-tight text-foreground tabular-nums",
            size === "sm" && "text-sm",
            size === "md" && "text-lg",
            size === "lg" && "text-3xl sm:text-4xl",
          )}
        >
          {formatDZD(price)}
        </span>
        {oldPrice ? (
          <span className="text-xs text-muted-foreground line-through tabular-nums">
            {formatDZD(oldPrice)}
          </span>
        ) : null}
        {discount > 0 ? (
          <span className="rounded-[2px] bg-primary/15 px-1.5 py-0.5 text-[0.625rem] font-bold text-primary">
            −{discount}%
          </span>
        ) : null}
      </div>
      <span className="text-[0.65rem] font-medium uppercase tracking-[0.1em] text-muted-foreground/80">
        {demoLabel}
      </span>
    </div>
  );
}
