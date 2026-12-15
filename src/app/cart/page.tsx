import type { Metadata } from "next";
import { getServerLocale, getTranslator } from "@/lib/i18n-server";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CartView } from "@/features/cart/cart-view";

export const metadata: Metadata = {
  title: "Panier",
  description: "Votre panier de démonstration MDI Informatique.",
};

export default async function CartPage() {
  const locale = await getServerLocale();
  const t = getTranslator(locale);

  return (
    <div className="container-shell py-10 sm:py-14">
      <Breadcrumbs items={[{ label: t("productHome"), href: "/" }, { label: t("cartTitle") }]} />
      <div className="mb-8 mt-6">
        <p className="eyebrow">{t("demoNoticeShort")}</p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] sm:text-5xl">{t("cartTitle")}</h1>
      </div>
      <CartView />
    </div>
  );
}
