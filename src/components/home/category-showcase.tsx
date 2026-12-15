import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/types";
import { categories, featuredCategorySlugs } from "@/data/catalog";
import { getTranslator } from "@/lib/i18n-server";
import { localizedCategoryName, localizedCategoryTagline } from "@/lib/localize";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";

export function CategoryShowcase({ locale }: { locale: Locale }) {
  const t = getTranslator(locale);
  const featured = featuredCategorySlugs
    .map((slug) => categories.find((category) => category.slug === slug))
    .filter((category): category is NonNullable<typeof category> => Boolean(category));

  return (
    <section className="section-pad">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow={t("catEyebrow")}
            title={t("catTitle")}
            subtitle={t("catSubtitle")}
            actionLabel={t("catViewAll")}
            actionHref="/categories"
          />
        </Reveal>

        <Stagger className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {featured.map((category) => (
            <StaggerItem key={category.slug}>
              <Link
                href={`/categories/${category.slug}`}
                className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden border border-border bg-surface-2 p-4 sm:aspect-[5/4]"
              >
                <Image
                  src={category.image}
                  alt={localizedCategoryName(category, locale)}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover opacity-60 transition-all duration-700 group-hover:scale-105 group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent" />
                <div className="absolute inset-0 border border-transparent transition-colors group-hover:border-primary/50" />
                <div className="relative flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-primary">
                      {localizedCategoryTagline(category, locale)}
                    </p>
                    <h3 className="mt-1 truncate text-sm font-extrabold tracking-tight sm:text-base">
                      {localizedCategoryName(category, locale)}
                    </h3>
                  </div>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/20 bg-background/60 text-foreground backdrop-blur transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
