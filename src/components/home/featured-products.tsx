import type { Locale } from "@/types";
import { products } from "@/data/catalog";
import { getTranslator } from "@/lib/i18n-server";
import { ProductGrid } from "@/features/products/product-grid";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

export function FeaturedProducts({ locale }: { locale: Locale }) {
  const t = getTranslator(locale);
  const featured = products.filter((product) => product.badge).slice(0, 8);

  return (
    <section className="section-pad border-y border-border bg-surface/40">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow={t("featEyebrow")}
            title={t("featTitle")}
            subtitle={t("featSubtitle")}
            actionLabel={t("featViewAll")}
            actionHref="/shop"
          />
        </Reveal>
        <div className="mt-10">
          <ProductGrid products={featured} animate />
        </div>
      </div>
    </section>
  );
}
