"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Trash2, Truck } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { formatDZD } from "@/lib/format";
import { localizedProductName } from "@/lib/localize";
import { getProductBySlug } from "@/data/catalog";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/shared/quantity-selector";
import { EmptyState } from "@/components/shared/empty-state";
import { useCartStore } from "@/store/cart";
import { useMounted } from "@/hooks/use-mounted";

export function CartView() {
  const { t, locale } = useI18n();
  const mounted = useMounted();
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  if (!mounted) return null;

  const lines = items
    .map((line) => ({ line, product: getProductBySlug(line.productId) }))
    .filter((entry): entry is { line: typeof entry.line; product: NonNullable<typeof entry.product> } =>
      Boolean(entry.product),
    );
  const subtotal = lines.reduce((sum, { line, product }) => sum + product.price * line.quantity, 0);

  if (lines.length === 0) {
    return (
      <EmptyState
        title={t("cartEmpty")}
        description={t("cartEmptyHint")}
        actionLabel={t("cartContinue")}
        actionHref="/shop"
        icon={<ShoppingBag className="size-6" />}
      />
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="border border-border bg-surface">
        <div className="hidden grid-cols-[1fr_100px_130px] gap-4 border-b border-border px-5 py-3 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted-foreground sm:grid">
          <span>{t("cartProduct")}</span>
          <span className="text-center">{t("cartQuantity")}</span>
          <span className="text-end">{t("cartPrice")}</span>
        </div>
        {lines.map(({ line, product }) => (
          <div
            key={line.productId}
            className="grid grid-cols-1 gap-4 border-b border-border p-5 last:border-b-0 sm:grid-cols-[1fr_100px_130px] sm:items-center"
          >
            <div className="flex min-w-0 items-center gap-4">
              <Link
                href={`/product/${product.slug}`}
                className="relative size-20 shrink-0 overflow-hidden rounded-[2px] bg-surface-2"
              >
                <Image src={product.image} alt="" fill sizes="80px" className="object-cover" />
              </Link>
              <div className="min-w-0">
                <span className="text-[0.65rem] font-bold uppercase tracking-wider text-primary">
                  {product.brand}
                </span>
                <Link
                  href={`/product/${product.slug}`}
                  className="mt-1 line-clamp-2 block text-sm font-bold transition-colors hover:text-primary"
                >
                  {localizedProductName(product, locale)}
                </Link>
                <button
                  type="button"
                  onClick={() => removeItem(line.productId)}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-destructive"
                >
                  <Trash2 className="size-3.5" />
                  {t("cartRemove")}
                </button>
              </div>
            </div>
            <div className="flex justify-start sm:justify-center">
              <QuantitySelector
                value={line.quantity}
                onChange={(value) => updateQuantity(line.productId, value)}
                ariaLabel={t("cartQuantity")}
              />
            </div>
            <div className="flex items-center justify-between sm:block sm:text-end">
              <span className="text-sm font-extrabold tabular-nums sm:block">
                {formatDZD(product.price * line.quantity)}
              </span>
              <span className="text-[0.65rem] text-muted-foreground sm:mt-1">
                {formatDZD(product.price)} / {t("commonUnit")}
              </span>
            </div>
          </div>
        ))}
        <div className="flex items-center justify-between px-5 py-3">
          <Link href="/shop" className="text-xs font-bold text-primary hover:underline">
            ← {t("cartContinue")}
          </Link>
          <button
            type="button"
            onClick={clearCart}
            className="text-xs text-muted-foreground transition-colors hover:text-destructive"
          >
            {t("cartClear")}
          </button>
        </div>
      </div>

      <aside className="h-fit border border-border bg-surface p-6 lg:sticky lg:top-24">
        <h2 className="text-lg font-extrabold tracking-tight">{t("cartTotal")}</h2>
        <div className="mt-6 flex items-center justify-between border-b border-border pb-4">
          <span className="text-sm text-muted-foreground">{t("cartSubtotal")}</span>
          <span className="text-xl font-extrabold tabular-nums">{formatDZD(subtotal)}</span>
        </div>
        <div className="flex items-start justify-between gap-4 border-b border-border py-4">
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            <Truck className="size-4 text-primary" />
            {t("cartDelivery")}
          </span>
          <span className="text-end text-xs text-muted-foreground">{t("cartDeliveryNote")}</span>
        </div>
        <div className="flex items-center justify-between py-5">
          <span className="text-sm font-bold">{t("cartTotal")}</span>
          <span className="text-2xl font-black tabular-nums">{formatDZD(subtotal)}</span>
        </div>
        <p className="text-[0.68rem] leading-relaxed text-primary">
          {t("cartDemoTotal")}
        </p>
        <Button className="mt-5 w-full" size="lg" render={<Link href="/checkout" />}>
          {t("cartCheckout")}
          <ArrowRight className="size-4 rtl:rotate-180" />
        </Button>
      </aside>
    </div>
  );
}
