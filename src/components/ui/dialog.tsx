"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

export const Dialog = DialogPrimitive.Root;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;

type Side = "center" | "right" | "left" | "top";

const popupStyles: Record<Side, string> = {
  center:
    "fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-md border border-border bg-surface shadow-2xl",
  right:
    "fixed inset-y-0 end-0 z-50 flex h-dvh w-full max-w-md flex-col border-s border-border bg-surface shadow-2xl",
  left:
    "fixed inset-y-0 start-0 z-50 flex h-dvh w-full max-w-md flex-col border-e border-border bg-surface shadow-2xl",
  top: "fixed inset-x-0 top-0 z-50 w-full border-b border-border bg-surface shadow-2xl",
};

const animationStyles: Record<Side, string> = {
  center:
    "transition-[opacity,transform,scale] duration-200 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
  right:
    "transition-[opacity,transform] duration-300 ease-out data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full rtl:data-[starting-style]:-translate-x-full rtl:data-[ending-style]:-translate-x-full",
  left:
    "transition-[opacity,transform] duration-300 ease-out data-[starting-style]:-translate-x-full data-[ending-style]:-translate-x-full rtl:data-[starting-style]:translate-x-full rtl:data-[ending-style]:translate-x-full",
  top: "transition-[opacity,transform] duration-300 ease-out data-[starting-style]:-translate-y-full data-[ending-style]:-translate-y-full",
};

interface DialogContentProps {
  children: React.ReactNode;
  className?: string;
  side?: Side;
  title: string;
  description?: string;
  showClose?: boolean;
  hideTitle?: boolean;
}

export function DialogContent({
  children,
  className,
  side = "center",
  title,
  description,
  showClose = true,
  hideTitle = false,
}: DialogContentProps) {
  const { t } = useI18n();

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-40 bg-black/75 backdrop-blur-[3px] transition-opacity duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
      <DialogPrimitive.Popup
        className={cn(popupStyles[side], animationStyles[side], className)}
      >
        <div className={cn("flex items-start justify-between gap-4 px-5 pt-5", side === "center" && "pb-2")}>
          <div className="min-w-0">
            <DialogTitle
              className={cn(
                "text-lg font-bold tracking-tight",
                hideTitle && "sr-only",
              )}
            >
              {title}
            </DialogTitle>
            {description ? (
              <DialogDescription className="mt-1 text-sm text-muted-foreground">
                {description}
              </DialogDescription>
            ) : null}
          </div>
          {showClose ? (
            <DialogClose
              aria-label={t("commonClose")}
              className="grid size-9 shrink-0 place-items-center rounded-sm text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              <X className="size-4" />
            </DialogClose>
          ) : null}
        </div>
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}
