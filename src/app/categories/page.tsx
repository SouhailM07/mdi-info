import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/catalog";
import { getServerLocale, getTranslator } from "@/lib/i18n-server";
import { localizedCategoryDescription, localizedCategoryName } from "@/lib/localize";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Stagger, StaggerItem } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Catégories",
  description: "Toutes les catégories de matériel informatique et gaming MDI Informatique.",
};

export default async function CategoriesPage() {
  const locale = await getServerLocale();
  const t = getTranslator(locale);

  return (
    <div className="container-shell py-10 sm:py-14">
      <Breadcrumbs items={[{ label: t("productHome"), href: "/" }, { label: t("navCategories") }]} />

      <div className="mb-10 mt-6 max-w-2xl">
        <p className="eyebrow">{t("catIndexEyebrow")}</p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] sm:text-5xl">{t("catIndexTitle")}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("catIndexSubtitle")}
        </p>
      </div>

      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <StaggerItem key={category.slug}>
            <Link
              href={`/categories/${category.slug}`}
              className="group flex flex-col overflow-hidden border border-border bg-surface transition-colors hover:border-primary/45"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-surface-2">
                <Image
                  src={category.image}
                  alt={localizedCategoryName(category, locale)}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg font-extrabold tracking-tight group-hover:text-primary">
                  {localizedCategoryName(category, locale)}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {localizedCategoryDescription(category, locale)}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                  {t("catExplore")}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
