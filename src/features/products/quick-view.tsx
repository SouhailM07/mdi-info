"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ProductPrice } from "@/components/shared/price";
import { useI18n } from "@/lib/i18n";
import {
  localizedProductDescription,
  localizedProductName,
  localizedSpecLabel,
} from "@/lib/localize";
import { getProductBySlug } from "@/data/catalog";
import { useUIStore } from "@/store/ui";
import { useCartStore } from "@/store/cart";

export function QuickView() {
  const { t, locale } = useI18n();
  const slug = useUIStore((state) => state.quickViewSlug);
  const setSlug = useUIStore((state) => state.setQuickViewSlug);
  const addItem = useCartStore((state) => state.addItem);
  const product = slug ? getProductBySlug(slug) : undefined;

  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && setSlug(null)}>
      {product ? (
        <DialogContent
          side="center"
          title={localizedProductName(product, locale)}
          description={t("productQuickView")}
          className="max-w-3xl overflow-hidden"
        >
          <div className="grid max-h-[75dvh] grid-cols-1 overflow-y-auto border-t border-border sm:grid-cols-2">
            <div className="relative min-h-56 bg-surface-2 sm:min-h-80">
              <Image
                src={product.image}
                alt={localizedProductName(product, locale)}
                fill
                sizes="(max-width: 640px) 100vw, 380px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col p-5 sm:p-6">
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-primary">
                {product.brand}
              </span>
              <h3 className="mt-2 text-xl font-extrabold leading-tight tracking-tight">
                {localizedProductName(product, locale)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {localizedProductDescription(product, locale)}
              </p>

              <div className="mt-5 border-y border-border py-4">
                <ProductPrice
                  price={product.price}
                  oldPrice={product.oldPrice}
                  demoLabel={t("productPriceDemo")}
                  size="lg"
                />
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                {product.specs.slice(0, 4).map((spec) => (
                  <div key={spec.label} className="min-w-0">
                    <dt className="truncate text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                      {localizedSpecLabel(spec, locale)}
                    </dt>
                    <dd className="truncate text-xs font-semibold">{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <Button
                  onClick={() => {
                    addItem(product.id);
                    setSlug(null);
                  }}
                  className="flex-1"
                >
                  <ShoppingBag className="size-4" />
                  {t("productAddToCart")}
                </Button>
                <DialogClose
                  render={
                    <Link href={`/product/${product.slug}`} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-sm border border-border px-4 text-sm font-semibold transition-colors hover:border-primary/60 hover:bg-surface-2">
                      {t("productViewDetails")}
                      <ArrowUpRight className="size-4" />
                    </Link>
                  }
                />
              </div>
            </div>
          </div>
        </DialogContent>
      ) : null}
    </Dialog>
  );
}
