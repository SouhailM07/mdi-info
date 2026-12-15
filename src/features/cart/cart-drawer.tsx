"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/shared/quantity-selector";
import { EmptyState } from "@/components/shared/empty-state";
import { useI18n } from "@/lib/i18n";
import { formatDZD } from "@/lib/format";
import { localizedProductName } from "@/lib/localize";
import { getProductBySlug } from "@/data/catalog";
import { useCartStore } from "@/store/cart";
import { useUIStore } from "@/store/ui";

export function CartDrawer() {
  const { t, locale } = useI18n();
  const open = useUIStore((state) => state.cartOpen);
  const setOpen = useUIStore((state) => state.setCartOpen);
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const lines = items
    .map((line) => ({ line, product: getProductBySlug(line.productId) }))
    .filter((entry): entry is { line: typeof entry.line; product: NonNullable<typeof entry.product> } =>
      Boolean(entry.product),
    );
  const subtotal = lines.reduce((sum, { line, product }) => sum + product.price * line.quantity, 0);
  const count = items.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        side="right"
        title={t("cartTitle")}
        description={count > 0 ? `${count} ${t("cartCount")}` : t("cartDemoTotal")}
        className="p-0"
        showClose
      >
        <div className="flex min-h-0 flex-1 flex-col">
          {lines.length === 0 ? (
            <div className="p-5">
              <EmptyState
                title={t("cartEmpty")}
                description={t("cartEmptyHint")}
                actionLabel={t("cartContinue")}
                actionHref="/shop"
                icon={<ShoppingBag className="size-6" />}
              />
            </div>
          ) : (
            <>
              <div className="no-scrollbar flex-1 overflow-y-auto border-t border-border px-5">
                {lines.map(({ line, product }) => (
                  <div
                    key={line.productId}
                    className="flex gap-3 border-b border-border py-4 last:border-b-0"
                  >
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-[2px] bg-surface-2">
                      <Image
                        src={product.image}
                        alt={localizedProductName(product, locale)}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={() => setOpen(false)}
                          className="line-clamp-2 text-xs font-bold leading-snug transition-colors hover:text-primary"
                        >
                          {localizedProductName(product, locale)}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(line.productId)}
                          aria-label={`${t("cartRemove")} ${localizedProductName(product, locale)}`}
                          className="shrink-0 text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                      <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-wider text-primary">
                        {product.brand}
                      </span>
                      <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                        <QuantitySelector
                          value={line.quantity}
                          onChange={(value) => updateQuantity(line.productId, value)}
                          compact
                          ariaLabel={t("cartQuantity")}
                        />
                        <span className="text-sm font-bold tabular-nums">
                          {formatDZD(product.price * line.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border bg-surface-2/40 p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{t("cartSubtotal")}</span>
                  <span className="text-lg font-extrabold tabular-nums">
                    {formatDZD(subtotal)}
                  </span>
                </div>
                <p className="mt-2 text-[0.7rem] leading-relaxed text-muted-foreground">
                  {t("cartDemoTotal")}
                </p>
                <Button
                  className="mt-4 w-full"
                  size="lg"
                  onClick={() => setOpen(false)}
                  render={<Link href="/checkout" />}
                >
                  {t("cartCheckout")}
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </Button>
                <DialogClose
                  render={
                    <button
                      type="button"
                      className="mt-2 w-full py-2 text-center text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {t("cartContinue")}
                    </button>
                  }
                />
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
