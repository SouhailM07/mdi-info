import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlertCircle, Check, Package } from "lucide-react";
import {
  getCategoryBySlug,
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/catalog";
import { getServerLocale, getTranslator } from "@/lib/i18n-server";
import {
  localizedCategoryName,
  localizedProductDescription,
  localizedProductName,
  localizedSpecLabel,
} from "@/lib/localize";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ProductPrice } from "@/components/shared/price";
import { ProductGrid } from "@/features/products/product-grid";
import { ProductGallery } from "@/features/products/product-gallery";
import { ProductActions } from "@/features/products/product-actions";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Produit introuvable" };
  return {
    title: product.name,
    description: product.summary,
    openGraph: { images: [product.image] },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const locale = await getServerLocale();
  const t = getTranslator(locale);
  const category = getCategoryBySlug(product.categorySlug);
  const related = getRelatedProducts(product);
  const name = localizedProductName(product, locale);
  const inStock = product.availability === "in_stock";

  return (
    <div className="container-shell py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { label: t("productHome"), href: "/" },
          { label: t("navShop"), href: "/shop" },
          {
            label: category ? localizedCategoryName(category, locale) : "",
            href: category ? `/categories/${category.slug}` : undefined,
          },
          { label: name },
        ]}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
        <ProductGallery product={product} />

        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="muted">{product.brand}</Badge>
            {product.badge ? (
              <Badge variant={product.badge === "promo" ? "default" : "outline"}>
                {product.badge === "promo"
                  ? t("commonPromo")
                  : product.badge === "new"
                    ? t("commonNew")
                    : t("commonPopular")}
              </Badge>
            ) : null}
            <Badge variant="demo">{t("commonDemo")}</Badge>
          </div>

          <h1 className="mt-4 text-balance text-3xl font-black leading-[1.1] tracking-[-0.045em] sm:text-4xl lg:text-[2.75rem]">
            {name}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {localizedProductDescription(product, locale)}
          </p>

          <div className="mt-7 border-y border-border py-6">
            <ProductPrice
              price={product.price}
              oldPrice={product.oldPrice}
              demoLabel={t("productPriceDemo")}
              size="lg"
            />
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs">
            <span className="font-semibold text-muted-foreground">{t("productAvailability")} :</span>
            <span className={cn("inline-flex items-center gap-1.5 font-semibold", inStock ? "text-primary" : "text-foreground")}>
              {inStock ? <Check className="size-3.5" /> : <Package className="size-3.5" />}
              {inStock ? t("productAvailableDemo") : t("productOnOrderDemo")}
            </span>
          </div>

          <p className="mt-4 flex items-start gap-2 rounded-sm border border-primary/25 bg-primary/5 p-3 text-[0.72rem] leading-relaxed text-muted-foreground">
            <AlertCircle className="mt-0.5 size-3.5 shrink-0 text-primary" />
            {t("productDemoDisclaimer")}
          </p>

          <div className="mt-7">
            <ProductActions productId={product.id} />
          </div>

          <div className="mt-9">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em]">{t("productSpecs")}</h2>
            <dl className="mt-4 grid grid-cols-1 border border-border sm:grid-cols-2">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex flex-col gap-1 border-b border-border p-4 odd:border-e sm:odd:border-e">
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-wider text-muted-foreground">
                    {localizedSpecLabel(spec, locale)}
                  </dt>
                  <dd className="text-sm font-semibold">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <section className="mt-20 border-t border-border pt-12">
        <Reveal>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t("productRelated")}</h2>
        </Reveal>
        <div className="mt-8">
          <ProductGrid products={related} />
        </div>
      </section>
    </div>
  );
}
