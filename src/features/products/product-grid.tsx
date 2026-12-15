import type { Product } from "@/types";
import { ProductCard } from "@/features/products/product-card";
import { Stagger, StaggerItem } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

export function ProductGrid({
  products,
  view = "grid",
  className,
  animate = true,
}: {
  products: Product[];
  view?: "grid" | "list";
  className?: string;
  animate?: boolean;
}) {
  const gridClasses = cn(
    view === "grid"
      ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : "flex flex-col gap-4",
    className,
  );

  if (!animate) {
    return (
      <div className={gridClasses}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} view={view} />
        ))}
      </div>
    );
  }

  return (
    <Stagger className={gridClasses}>
      {products.map((product) => (
        <StaggerItem key={product.id} className={cn(view === "list" && "w-full")}>
          <ProductCard product={product} view={view} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
