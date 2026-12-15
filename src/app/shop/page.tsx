import type { Metadata } from "next";
import { products } from "@/data/catalog";
import { getServerLocale, getTranslator } from "@/lib/i18n-server";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ShopBrowser } from "@/features/shop/shop-browser";

export const metadata: Metadata = {
  title: "Boutique — catalogue de démonstration",
  description:
    "Explorez le catalogue de démonstration MDI Informatique : PC gaming, composants, écrans et périphériques.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; promo?: string }>;
}) {
  const locale = await getServerLocale();
  const t = getTranslator(locale);
  const params = await searchParams;

  return (
    <div className="container-shell py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: t("productHome"), href: "/" },
          { label: t("navShop") },
        ]}
      />

      <div className="mb-8 mt-6 max-w-2xl">
        <p className="eyebrow">{t("shopEyebrow")}</p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] sm:text-5xl">{t("shopTitle")}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("shopSubtitle")}
        </p>
        <p className="mt-3 inline-flex items-center rounded-[2px] border border-primary/30 bg-primary/10 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-primary">
          {t("demoNoticeShort")}
        </p>
      </div>

      <ShopBrowser
        key={`${params.q ?? ""}-${params.category ?? ""}-${params.promo ?? ""}`}
        products={products}
        initialQuery={params.q ?? ""}
        initialCategory={params.category ?? ""}
        initialPromo={params.promo === "1"}
      />
    </div>
  );
}
