"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, Eye, Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";
import {
  localizedCategoryName,
  localizedProductName,
  localizedProductSummary,
} from "@/lib/localize";
import { getCategoryBySlug } from "@/data/catalog";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useUIStore } from "@/store/ui";
import { ProductPrice } from "@/components/shared/price";
import { Button } from "@/components/ui/button";

export function ProductCard({
  product,
  view = "grid",
}: {
  product: Product;
  view?: "grid" | "list";
}) {
  const { locale, t } = useI18n();
  const addItem = useCartStore((state) => state.addItem);
  const isFavorite = useWishlistStore((state) => state.ids.includes(product.id));
  const toggleFavorite = useWishlistStore((state) => state.toggle);
  const setQuickViewSlug = useUIStore((state) => state.setQuickViewSlug);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function handleAdd() {
    addItem(product.id);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  }

  const category = getCategoryBySlug(product.categorySlug);
  const name = localizedProductName(product, locale);
  const summary = localizedProductSummary(product, locale);
  const href = `/product/${product.slug}`;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden border border-border bg-surface transition-colors duration-300 hover:border-primary/45",
        view === "list" && "sm:flex-row",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-surface-2",
          view === "grid" ? "aspect-[4/3]" : "aspect-[4/3] sm:aspect-auto sm:w-56 sm:shrink-0",
        )}
      >
        <Link href={href} className="absolute inset-0 z-10" aria-label={name} />
        <Image
          src={product.image}
          alt={name}
          fill
          sizes={view === "grid" ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" : "224px"}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute start-3 top-3 z-20 flex flex-col items-start gap-1.5">
          {product.badge ? (
            <span
              className={cn(
                "rounded-[2px] px-2 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] shadow-sm",
                product.badge === "promo"
                  ? "bg-primary text-primary-foreground"
                  : "bg-background/90 text-foreground backdrop-blur",
              )}
            >
              {product.badge === "promo"
                ? t("commonPromo")
                : product.badge === "new"
                  ? t("commonNew")
                  : t("commonPopular")}
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={isFavorite ? t("productWishlistRemove") : t("productWishlistAdd")}
          aria-pressed={isFavorite}
          className="absolute end-3 top-3 z-20 grid size-8 place-items-center rounded-[2px] border border-white/10 bg-background/80 text-foreground/80 backdrop-blur transition-colors hover:border-primary hover:text-primary"
        >
          <Heart className={cn("size-4", isFavorite && "fill-primary text-primary")} />
        </button>

        <button
          type="button"
          onClick={() => setQuickViewSlug(product.slug)}
          className="absolute bottom-3 start-1/2 z-20 inline-flex h-8 -translate-x-1/2 items-center gap-1.5 rounded-[2px] bg-background/90 px-3 text-xs font-semibold text-foreground opacity-0 backdrop-blur transition-all duration-300 hover:bg-primary hover:text-primary-foreground group-hover:opacity-100 focus-visible:opacity-100 rtl:translate-x-1/2"
        >
          <Eye className="size-3.5" />
          {t("productQuickView")}
        </button>
      </div>

      <div className={cn("flex flex-1 flex-col p-4", view === "list" && "sm:p-5")}>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-primary">
            {product.brand}
          </span>
          {category ? (
            <span className="truncate text-[0.65rem] text-muted-foreground">
              {localizedCategoryName(category, locale)}
            </span>
          ) : null}
        </div>
        <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-snug tracking-tight transition-colors group-hover:text-primary">
          <Link href={href}>{name}</Link>
        </h3>
        <p className="mt-1.5 line-clamp-1 text-xs text-muted-foreground">{summary}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <ProductPrice
            price={product.price}
            oldPrice={product.oldPrice}
            demoLabel={t("productPriceDemo")}
            size="sm"
          />
          <Button
            size="icon-sm"
            onClick={handleAdd}
            aria-label={added ? t("productAdded") : t("productAddToCart")}
            title={added ? t("productAdded") : t("productAddToCart")}
            className={cn(
              "size-9 shrink-0 rounded-[2px]",
              added && "bg-foreground text-background hover:bg-foreground",
            )}
          >
            {added ? <Check className="size-4" /> : <ShoppingBag className="size-4" />}
          </Button>
        </div>
      </div>
    </article>
  );
}
