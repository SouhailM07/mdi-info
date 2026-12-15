"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutGrid, List, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import type { Product } from "@/types";
import { categories, maxDemoPrice } from "@/data/catalog";
import { formatDZD } from "@/lib/format";
import { localizedCategoryName } from "@/lib/localize";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { ProductGrid } from "@/features/products/product-grid";

type SortKey = "popular" | "price-asc" | "price-desc" | "newest";
type Availability = "all" | "in_stock" | "on_order";

const PAGE_SIZE = 9;

export function ShopBrowser({
  products,
  initialQuery = "",
  initialCategory = "",
  initialPromo = false,
}: {
  products: Product[];
  initialQuery?: string;
  initialCategory?: string;
  initialPromo?: boolean;
}) {
  const { t, locale } = useI18n();
  const router = useRouter();

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : [],
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [availability, setAvailability] = useState<Availability>("all");
  const [promoOnly, setPromoOnly] = useState(initialPromo);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(maxDemoPrice);
  const [sort, setSort] = useState<SortKey>("popular");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [pagination, setPagination] = useState({ key: "", count: PAGE_SIZE });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const brands = useMemo(
    () => Array.from(new Set(products.map((product) => product.brand))).sort(),
    [products],
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const result = products.filter((product) => {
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

      if (normalized && !haystack.includes(normalized)) return false;
      if (selectedCategories.length && !selectedCategories.includes(product.categorySlug)) return false;
      if (selectedBrands.length && !selectedBrands.includes(product.brand)) return false;
      if (availability !== "all" && product.availability !== availability) return false;
      if (promoOnly && !product.oldPrice) return false;
      if (product.price < minPrice || product.price > maxPrice) return false;
      return true;
    });

    return result.sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "newest":
          return b.addedAt.localeCompare(a.addedAt);
        case "popular":
        default:
          return b.popularity - a.popularity;
      }
    });
  }, [products, query, selectedCategories, selectedBrands, availability, promoOnly, minPrice, maxPrice, sort]);

  // Pagination resets automatically when any filter changes (no syncing effect needed).
  const filterKey = JSON.stringify([
    query,
    selectedCategories,
    selectedBrands,
    availability,
    promoOnly,
    minPrice,
    maxPrice,
    sort,
  ]);
  const visibleCount = pagination.key === filterKey ? pagination.count : PAGE_SIZE;
  const visible = filtered.slice(0, visibleCount);

  function toggleValue(list: string[], value: string, setter: (next: string[]) => void) {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  function reset() {
    setQuery("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setAvailability("all");
    setPromoOnly(false);
    setMinPrice(0);
    setMaxPrice(maxDemoPrice);
    setSort("popular");
    router.replace("/shop");
  }

  const hasFilters =
    Boolean(query) ||
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    availability !== "all" ||
    promoOnly ||
    minPrice > 0 ||
    maxPrice < maxDemoPrice;

  const filterPanel = (
    <div className="flex flex-col gap-7">
      <div>
        <p className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-foreground">
          {t("shopPriceRange")}
        </p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="tabular-nums">{formatDZD(minPrice)}</span>
          <span className="h-px flex-1 bg-border" />
          <span className="tabular-nums">{formatDZD(maxPrice)}</span>
        </div>
        <div className="mt-3 flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 text-[0.65rem] uppercase tracking-wider text-muted-foreground">
            {t("shopPriceRange")} — min
            <input
              type="range"
              min={0}
              max={maxDemoPrice}
              step={1000}
              value={minPrice}
              onChange={(event) => setMinPrice(Math.min(Number(event.target.value), maxPrice))}
              className="w-full accent-[var(--primary)]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[0.65rem] uppercase tracking-wider text-muted-foreground">
            {t("shopPriceRange")} — max
            <input
              type="range"
              min={0}
              max={maxDemoPrice}
              step={1000}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Math.max(Number(event.target.value), minPrice))}
              className="w-full accent-[var(--primary)]"
            />
          </label>
        </div>
      </div>

      <FilterGroup title={t("shopCategories")}>
        {categories.map((category) => (
          <FilterCheckbox
            key={category.slug}
            label={localizedCategoryName(category, locale)}
            checked={selectedCategories.includes(category.slug)}
            onChange={() => toggleValue(selectedCategories, category.slug, setSelectedCategories)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title={t("shopBrands")}>
        {brands.map((brand) => (
          <FilterCheckbox
            key={brand}
            label={brand}
            checked={selectedBrands.includes(brand)}
            onChange={() => toggleValue(selectedBrands, brand, setSelectedBrands)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title={t("shopAvailability")}>
        <FilterCheckbox
          label={t("shopInStock")}
          checked={availability === "in_stock"}
          onChange={() => setAvailability(availability === "in_stock" ? "all" : "in_stock")}
        />
        <FilterCheckbox
          label={t("shopOnOrder")}
          checked={availability === "on_order"}
          onChange={() => setAvailability(availability === "on_order" ? "all" : "on_order")}
        />
        <FilterCheckbox
          label={t("shopPromoOnly")}
          checked={promoOnly}
          onChange={() => setPromoOnly((value) => !value)}
        />
      </FilterGroup>

      {hasFilters ? (
        <Button variant="outline" onClick={reset} className="w-full">
          <RotateCcw className="size-4" />
          {t("shopReset")}
        </Button>
      ) : null}
    </div>
  );

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground tabular-nums">{filtered.length}</span>
          <span>{t("shopResults")}</span>
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                router.replace("/shop");
              }}
              className="inline-flex items-center gap-1.5 rounded-sm border border-primary/30 bg-primary/10 px-2 py-1 text-xs font-semibold text-primary"
            >
              {t("shopSearchFor")} « {query} »
              <X className="size-3" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setMobileFiltersOpen(true)}
          >
            <SlidersHorizontal className="size-4" />
            {t("shopFilters")}
          </Button>

          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="hidden sm:inline">{t("shopSort")}</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              aria-label={t("shopSort")}
              className="h-8 rounded-sm border border-border bg-background px-2 text-xs font-semibold text-foreground outline-none transition-colors hover:border-muted-foreground focus-visible:border-primary"
            >
              <option value="popular">{t("shopSortPopular")}</option>
              <option value="price-asc">{t("shopSortPriceAsc")}</option>
              <option value="price-desc">{t("shopSortPriceDesc")}</option>
              <option value="newest">{t("shopSortNewest")}</option>
            </select>
          </label>

          <div className="flex items-center border border-border">
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-label={t("shopGrid")}
              aria-pressed={view === "grid"}
              className={cn(
                "grid size-8 place-items-center transition-colors",
                view === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <LayoutGrid className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              aria-label={t("shopList")}
              aria-pressed={view === "list"}
              className={cn(
                "grid size-8 place-items-center border-s border-border transition-colors",
                view === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <List className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-8">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto no-scrollbar pb-8">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.12em]">{t("shopFilters")}</p>
            {filterPanel}
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          {filtered.length === 0 ? (
            <div>
              <EmptyState
                title={t("shopNoResults")}
                description={t("shopNoResultsHint")}
                icon={<SlidersHorizontal className="size-6" />}
              />
              <div className="mt-5 flex justify-center">
                <Button variant="outline" onClick={reset}>
                  <RotateCcw className="size-4" />
                  {t("shopReset")}
                </Button>
              </div>
            </div>
          ) : (
            <>
              <ProductGrid products={visible} view={view} />
              {visible.length < filtered.length ? (
                <div className="mt-10 flex flex-col items-center gap-3">
                  <p className="text-xs text-muted-foreground">
                    {t("shopShowing")} {visible.length} {t("shopOf")} {filtered.length}
                  </p>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setPagination({ key: filterKey, count: visibleCount + PAGE_SIZE })}
                  >
                    {t("shopLoadMore")}
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>

      <Dialog open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <DialogContent side="left" title={t("shopFilters")} className="p-0">
          <div className="no-scrollbar flex-1 overflow-y-auto border-t border-border p-5">
            {filterPanel}
          </div>
          <div className="border-t border-border p-4">
            <DialogClose
              render={
                <Button className="w-full" size="lg">
                  {t("shopResults")} — {filtered.length}
                </Button>
              }
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-border pt-5">
      <p className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-foreground">{title}</p>
      <div className="flex max-h-56 flex-col gap-2.5 overflow-y-auto no-scrollbar">{children}</div>
    </div>
  );
}

function FilterCheckbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-3.5 shrink-0 rounded-[2px] border-border bg-background accent-[var(--primary)]"
      />
      <span className={cn("truncate", checked && "font-semibold text-foreground")}>{label}</span>
    </label>
  );
}
