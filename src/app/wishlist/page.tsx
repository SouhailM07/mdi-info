import type { Metadata } from "next";
import { getServerLocale, getTranslator } from "@/lib/i18n-server";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { WishlistView } from "@/features/wishlist/wishlist-view";

export const metadata: Metadata = {
  title: "Favoris",
  description: "Vos produits favoris MDI Informatique (stockage local).",
};

export default async function WishlistPage() {
  const locale = await getServerLocale();
  const t = getTranslator(locale);

  return (
    <div className="container-shell py-10 sm:py-14">
      <Breadcrumbs items={[{ label: t("productHome"), href: "/" }, { label: t("navOpenWishlist") }]} />
      <div className="mb-8 mt-6">
        <p className="eyebrow">{t("demoNoticeShort")}</p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] sm:text-5xl">{t("navOpenWishlist")}</h1>
      </div>
      <WishlistView />
    </div>
  );
}
