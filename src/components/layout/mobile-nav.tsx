"use client";

import Link from "next/link";
import { ArrowUpRight, Phone, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { BrandLogo } from "@/components/shared/brand-logo";
import { useI18n } from "@/lib/i18n";
import { primaryNav, secondaryNav, contactInfo } from "@/lib/navigation";
import { categories } from "@/data/catalog";
import { localizedCategoryName } from "@/lib/localize";
import { useUIStore } from "@/store/ui";

export function MobileNav() {
  const { t, locale } = useI18n();
  const open = useUIStore((state) => state.mobileNavOpen);
  const setOpen = useUIStore((state) => state.setMobileNavOpen);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent side="left" title={t("navMain")} className="p-0" showClose={false}>
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <BrandLogo compact />
          <DialogClose
            aria-label={t("navCloseMenu")}
            className="grid size-9 place-items-center rounded-sm text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
          >
            <X className="size-5" />
          </DialogClose>
        </div>

        <div className="no-scrollbar flex-1 overflow-y-auto px-5 py-6">
          <nav aria-label={t("navMain")} className="flex flex-col">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3.5 text-base font-bold tracking-tight transition-colors hover:text-primary"
              >
                {t(item.labelKey)}
              </Link>
            ))}
          </nav>

          <p className="eyebrow mb-3 mt-8">{t("shopCategories")}</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            {categories.slice(0, 10).map((category) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                onClick={() => setOpen(false)}
                className="py-2 text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                {localizedCategoryName(category, locale)}
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-2">
            {secondaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
              >
                {t(item.labelKey)}
                <ArrowUpRight className="size-3.5 rtl:rotate-180" />
              </Link>
            ))}
          </div>
        </div>

        <div className="border-t border-border p-5">
          <Link
            href={`tel:+213${contactInfo.phones[0].replace(/\s/g, "").replace(/^0/, "")}`}
            className="flex items-center gap-2 text-sm font-bold text-primary"
          >
            <Phone className="size-4" />
            {contactInfo.phones[0]}
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}
