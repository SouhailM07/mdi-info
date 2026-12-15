"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { componentCategorySlugs, primaryNav } from "@/lib/navigation";
import { categories } from "@/data/catalog";
import { localizedCategoryName } from "@/lib/localize";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useUIStore } from "@/store/ui";
import { useMounted } from "@/hooks/use-mounted";

export function SiteHeader() {
  const { t, locale, isArabic, toggleLocale } = useI18n();
  const pathname = usePathname();
  const mounted = useMounted();

  const setSearchOpen = useUIStore((state) => state.setSearchOpen);
  const setCartOpen = useUIStore((state) => state.setCartOpen);
  const setMobileNavOpen = useUIStore((state) => state.setMobileNavOpen);
  const toggleTheme = useUIStore((state) => state.toggleTheme);
  const theme = useUIStore((state) => state.theme);

  const cartCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  const wishlistCount = useWishlistStore((state) => state.ids.length);

  const [componentsOpen, setComponentsOpen] = useState(false);
  const componentsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (componentsRef.current && !componentsRef.current.contains(event.target as Node)) {
        setComponentsOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setComponentsOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const componentCategories = categories.filter((category) =>
    componentCategorySlugs.includes(category.slug),
  );

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="container-shell flex h-16 items-center justify-between gap-4">
        <BrandLogo />

        <nav aria-label={t("navMain")} className="hidden items-center gap-6 lg:flex">
          {primaryNav.map((item, index) => {
            const isComponents = index === 2;
            const active = isComponents
              ? pathname.startsWith("/categories") && pathname !== "/categories"
              : item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (isComponents) {
              return (
                <div key={item.href} ref={componentsRef} className="relative" onMouseEnter={() => setComponentsOpen(true)} onMouseLeave={() => setComponentsOpen(false)}>
                  <button
                    type="button"
                    aria-expanded={componentsOpen}
                    onClick={() => setComponentsOpen((value) => !value)}
                    className={cn(
                      "inline-flex items-center gap-1 py-2 text-[0.8rem] font-semibold transition-colors hover:text-primary",
                      active ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {t(item.labelKey)}
                    <ChevronDown className={cn("size-3.5 transition-transform", componentsOpen && "rotate-180")} />
                  </button>
                  {componentsOpen ? (
                    <div className="absolute top-full start-0 w-72 border border-border bg-surface p-2 shadow-2xl">
                      <p className="px-3 pb-2 pt-1 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-primary">
                        {t("navComponents")}
                      </p>
                      {componentCategories.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/categories/${category.slug}`}
                          onClick={() => setComponentsOpen(false)}
                          className="block px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
                        >
                          {localizedCategoryName(category, locale)}
                        </Link>
                      ))}
                      <Link
                        href="/categories"
                        onClick={() => setComponentsOpen(false)}
                        className="mt-1 block border-t border-border px-3 py-2 text-xs font-bold text-primary"
                      >
                        {t("catViewAll")}
                      </Link>
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "py-2 text-[0.8rem] font-semibold transition-colors hover:text-primary",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                {t(item.labelKey)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-0.5">
          <HeaderIcon label={t("navOpenSearch")} onClick={() => setSearchOpen(true)}>
            <Search className="size-[1.15rem]" />
          </HeaderIcon>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t("navLanguage")}
            className="grid h-9 min-w-9 place-items-center rounded-sm px-2 text-[0.7rem] font-black uppercase tracking-wider text-muted-foreground transition-colors hover:bg-surface-2 hover:text-primary"
          >
            {isArabic ? "FR" : "AR"}
          </button>

          <HeaderIcon
            label={t("navToggleTheme")}
            onClick={toggleTheme}
            className="hidden sm:grid"
          >
            {mounted && theme === "light" ? (
              <Moon className="size-[1.15rem]" />
            ) : (
              <Sun className="size-[1.15rem]" />
            )}
          </HeaderIcon>

          <Link
            href="/wishlist"
            aria-label={t("navOpenWishlist")}
            className="relative hidden h-9 w-9 place-items-center rounded-sm text-muted-foreground transition-colors hover:bg-surface-2 hover:text-primary sm:grid"
          >
            <Heart className="size-[1.15rem]" />
            {mounted && wishlistCount > 0 ? <Count value={wishlistCount} /> : null}
          </Link>

          <HeaderIcon label={t("navOpenCart")} onClick={() => setCartOpen(true)}>
            <ShoppingBag className="size-[1.15rem]" />
            {mounted && cartCount > 0 ? <Count value={cartCount} /> : null}
          </HeaderIcon>

          <HeaderIcon
            label={t("navOpenMenu")}
            onClick={() => setMobileNavOpen(true)}
            className="lg:hidden"
          >
            <Menu className="size-5" />
          </HeaderIcon>
        </div>
      </div>
    </header>
  );
}

function HeaderIcon({
  children,
  label,
  onClick,
  className,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "relative grid h-9 w-9 place-items-center rounded-sm text-muted-foreground transition-colors hover:bg-surface-2 hover:text-primary",
        className,
      )}
    >
      {children}
    </button>
  );
}

function Count({ value }: { value: number }) {
  return (
    <span className="absolute -end-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[0.6rem] font-black leading-4 text-primary-foreground">
      {value > 9 ? "9+" : value}
    </span>
  );
}
