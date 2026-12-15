"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n";
import { formatDZD } from "@/lib/format";
import { categories, products } from "@/data/catalog";
import {
  localizedCategoryName,
  localizedProductName,
} from "@/lib/localize";
import { useUIStore } from "@/store/ui";

export function SearchDialog() {
  const { t, locale, isArabic } = useI18n();
  const router = useRouter();
  const open = useUIStore((state) => state.searchOpen);
  const setOpen = useUIStore((state) => state.setSearchOpen);
  const [query, setQuery] = useState("");

  const normalized = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!normalized) return [];
    return products
      .filter((product) => {
        const category = categories.find((item) => item.slug === product.categorySlug);
        const haystack = [
          product.name,
          product.nameAr,
          product.brand,
          product.summary,
          category?.name,
          category?.nameAr,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(normalized);
      })
      .slice(0, 6);
  }, [normalized]);

  function close() {
    setOpen(false);
    setQuery("");
  }

  function goToProduct(slug: string) {
    close();
    router.push(`/product/${slug}`);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setQuery("");
      }}
    >
      <DialogContent
        side="top"
        title={t("searchTitle")}
        className="top-0 max-w-2xl translate-y-0 border-x-0 border-t-0 rounded-b-md p-0"
        showClose={false}
      >
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <Search className="size-5 shrink-0 text-primary" />
          <Input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchTitle")}
            className="h-auto border-0 bg-transparent px-0 text-base shadow-none focus-visible:ring-0"
          />
          <button
            type="button"
            onClick={close}
            aria-label={t("searchClose")}
            className="grid size-8 shrink-0 place-items-center rounded-sm text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="no-scrollbar max-h-[60dvh] overflow-y-auto p-3">
          {!normalized ? (
            <div className="p-3">
              <p className="eyebrow mb-3">{t("searchQuickLinks")}</p>
              <div className="flex flex-wrap gap-2">
                {categories.slice(0, 8).map((category) => (
                  <Link
                    key={category.slug}
                    href={`/categories/${category.slug}`}
                    onClick={close}
                    className="rounded-sm border border-border px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    {localizedCategoryName(category, locale)}
                  </Link>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center px-4 py-12 text-center">
              <div className="mb-4 grid size-12 place-items-center rounded-full border border-border bg-surface-2 text-muted-foreground">
                <Search className="size-5" />
              </div>
              <p className="font-bold">{t("searchNoResults")}</p>
              <p className="mt-1.5 text-sm text-muted-foreground">{t("searchNoResultsHint")}</p>
            </div>
          ) : (
            <>
              <p className="px-2 pb-2 pt-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                {t("searchResults")} — {results.length}
              </p>
              <ul>
                {results.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => goToProduct(product.slug)}
                      className="group flex w-full items-center gap-3 rounded-sm p-2 text-start transition-colors hover:bg-surface-2"
                    >
                      <div className="relative size-12 shrink-0 overflow-hidden rounded-[2px] bg-surface-2">
                        <Image
                          src={product.image}
                          alt={localizedProductName(product, locale)}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold group-hover:text-primary">
                          {localizedProductName(product, locale)}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {product.brand} · {formatDZD(product.price)}
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary rtl:rotate-180" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {normalized ? (
          <Link
            href={`/shop?q=${encodeURIComponent(normalized)}`}
            onClick={close}
            className="flex items-center justify-between border-t border-border px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface-2"
          >
            {t("searchViewAll")}
            <ArrowUpRight className="size-4 rtl:rotate-180" />
          </Link>
        ) : (
          <div className="border-t border-border px-5 py-2.5 text-[0.7rem] text-muted-foreground">
            {isArabic ? "اضغط Esc للإغلاق" : "Appuyez sur Échap pour fermer"}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
