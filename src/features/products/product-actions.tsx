"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/shared/quantity-selector";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";

export function ProductActions({ productId }: { productId: string }) {
  const { t } = useI18n();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const addItem = useCartStore((state) => state.addItem);
  const isFavorite = useWishlistStore((state) => state.ids.includes(productId));
  const toggleFavorite = useWishlistStore((state) => state.toggle);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function handleAdd() {
    addItem(productId, quantity);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t("productQuantity")}
        </span>
        <QuantitySelector value={quantity} onChange={setQuantity} />
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button size="xl" onClick={handleAdd} className="flex-1">
          {added ? <Check className="size-5" /> : <ShoppingBag className="size-5" />}
          {added ? t("productAdded") : t("productAddToCart")}
        </Button>
        <Button
          size="xl"
          variant="outline"
          onClick={() => toggleFavorite(productId)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? t("productWishlistRemove") : t("productWishlistAdd")}
          className={cn("shrink-0 border-border px-5", isFavorite && "border-primary text-primary")}
        >
          <Heart className={cn("size-5", isFavorite && "fill-primary")} />
        </Button>
      </div>
    </div>
  );
}
