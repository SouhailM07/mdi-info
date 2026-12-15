import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/types";
import { editorialImages } from "@/data/catalog";
import { getTranslator } from "@/lib/i18n-server";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

export function GamingShowcase({ locale }: { locale: Locale }) {
  const t = getTranslator(locale);

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={editorialImages.gaming}
          alt="Joueur en compétition gaming"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
      </div>

      <div className="container-shell py-24 sm:py-32">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{t("gamingEyebrow")}</p>
          <h2 className="text-balance mt-4 text-4xl font-black leading-[1.05] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            {t("gamingTitle")}
          </h2>
          <p className="text-pretty mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("gamingSubtitle")}
          </p>
          <Link href="/categories/graphics-cards" className={cn(buttonVariants({ size: "lg" }), "group mt-8")}>
            {t("gamingCta")}
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
