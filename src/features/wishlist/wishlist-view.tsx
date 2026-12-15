"use client";

import { Heart } from "lucide-react";
import { products } from "@/data/catalog";
import { useI18n } from "@/lib/i18n";
import { EmptyState } from "@/components/shared/empty-state";
import { ProductGrid } from "@/features/products/product-grid";
import { useWishlistStore } from "@/store/wishlist";
import { useMounted } from "@/hooks/use-mounted";

export function WishlistView() {
  const { t } = useI18n();
  const mounted = useMounted();
  const ids = useWishlistStore((state) => state.ids);

  if (!mounted) return null;

  const favorites = products.filter((product) => ids.includes(product.id));

  if (favorites.length === 0) {
    return (
      <EmptyState
        title={t("navOpenWishlist")}
        description={t("cartEmptyHint")}
        actionLabel={t("cartContinue")}
        actionHref="/shop"
        icon={<Heart className="size-6" />}
      />
    );
  }

  return (
    <div>
      <p className="mb-5 text-sm text-muted-foreground">
        {favorites.length} {t("shopResults")}
      </p>
      <ProductGrid products={favorites} />
    </div>
  );
}
