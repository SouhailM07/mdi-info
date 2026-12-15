import Link from "next/link";
import { MapPin, Phone, Truck } from "lucide-react";
import type { Locale } from "@/types";
import { getTranslator } from "@/lib/i18n-server";
import { contactInfo } from "@/lib/navigation";

export function AnnouncementBar({ locale }: { locale: Locale }) {
  const t = getTranslator(locale);

  return (
    <div className="border-b border-border bg-surface-2/60">
      <div className="container-shell flex min-h-9 items-center justify-between gap-4 py-1.5 text-[0.68rem] font-medium">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Truck className="size-3.5 shrink-0 text-primary" />
          <span className="hidden sm:inline">{t("announcementDelivery")}</span>
          <span className="sm:hidden">{locale === "ar" ? "توصيل للجزائر" : "Livraison DZ"}</span>
          <span className="hidden h-3 w-px bg-border md:block" />
          <MapPin className="hidden size-3.5 shrink-0 text-primary md:block" />
          <span className="hidden md:inline">Alger Centre</span>
        </div>

        <p className="hidden truncate text-center text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground/80 lg:block">
          {t("demoNoticeShort")}
        </p>

        <Link
          href={`tel:+213${contactInfo.phones[0].replace(/\s/g, "").replace(/^0/, "")}`}
          className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-primary transition-opacity hover:opacity-75"
        >
          <Phone className="size-3.5" />
          <span className="hidden sm:inline">{t("announcementContact")} : </span>
          {contactInfo.phones[0]}
        </Link>
      </div>
    </div>
  );
}
