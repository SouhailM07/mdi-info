"use client";

import { SearchDialog } from "@/features/search/search-dialog";
import { CartDrawer } from "@/features/cart/cart-drawer";
import { QuickView } from "@/features/products/quick-view";
import { MobileNav } from "@/components/layout/mobile-nav";

/** Overlays are mounted once at the root and controlled by the UI store. */
export function GlobalOverlays() {
  return (
    <>
      <SearchDialog />
      <CartDrawer />
      <QuickView />
      <MobileNav />
    </>
  );
}
