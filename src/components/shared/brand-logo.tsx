import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="MDI Informatique — accueil"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-[3px] bg-primary text-base font-black tracking-tighter text-primary-foreground transition-transform duration-300 group-hover:-rotate-3">
        M
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[1.35rem] font-black tracking-[-0.06em] text-foreground">
          MDI
        </span>
        <span
          className={cn(
            "mt-0.5 text-[0.55rem] font-bold uppercase tracking-[0.24em] transition-colors",
            compact ? "text-primary" : "text-muted-foreground group-hover:text-primary",
          )}
        >
          Informatique
        </span>
      </span>
    </Link>
  );
}
