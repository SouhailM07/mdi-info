import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { getServerLocale, getTranslator } from "@/lib/i18n-server";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CheckoutFlow } from "@/features/checkout/checkout-flow";

export const metadata: Metadata = {
  title: "Aperçu de commande (démonstration)",
  description:
    "Aperçu interactif de commande MDI Informatique. Aucune commande ni paiement n'est traité.",
};

export default async function CheckoutPage() {
  const locale = await getServerLocale();
  const t = getTranslator(locale);

  return (
    <div className="container-shell py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: t("productHome"), href: "/" },
          { label: t("cartTitle"), href: "/cart" },
          { label: t("checkoutTitle") },
        ]}
      />

      <div className="mb-8 mt-6 max-w-2xl">
        <p className="eyebrow">{t("demoNoticeShort")}</p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] sm:text-5xl">{t("checkoutTitle")}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t("checkoutSubtitle")}</p>
      </div>

      <div className="mb-7 flex items-start gap-3 rounded-sm border border-primary/30 bg-primary/5 p-4 text-sm leading-relaxed text-foreground">
        <AlertTriangle className="mt-0.5 size-4 shrink-0 text-primary" />
        {t("checkoutDemoBanner")}
      </div>

      <CheckoutFlow />
    </div>
  );
}
