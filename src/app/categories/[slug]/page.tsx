import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  categories,
  getCategoryBySlug,
  getProductsByCategory,
} from "@/data/catalog";
import { getServerLocale, getTranslator } from "@/lib/i18n-server";
import { localizedCategoryDescription, localizedCategoryName, localizedCategoryTagline } from "@/lib/localize";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ShopBrowser } from "@/features/shop/shop-browser";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Catégorie introuvable" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const locale = await getServerLocale();
  const t = getTranslator(locale);
  const categoryProducts = getProductsByCategory(slug);

  return (
    <div>
      <section className="relative isolate overflow-hidden border-b border-border bg-surface">
        <div className="absolute inset-0 -z-10">
          <Image
            src={category.image}
            alt={localizedCategoryName(category, locale)}
            fill
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
        </div>
        <div className="container-shell py-12 sm:py-16">
          <Breadcrumbs
            items={[
              { label: t("productHome"), href: "/" },
              { label: t("navCategories"), href: "/categories" },
              { label: localizedCategoryName(category, locale) },
            ]}
          />
          <p className="eyebrow mt-8">{localizedCategoryTagline(category, locale)}</p>
          <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] sm:text-5xl">
            {localizedCategoryName(category, locale)}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {localizedCategoryDescription(category, locale)}
          </p>
        </div>
      </section>

      <div className="container-shell py-10 sm:py-14">
        <ShopBrowser products={categoryProducts} initialCategory="" />
      </div>
    </div>
  );
}
