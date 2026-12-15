import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Cpu, MessageSquareText, Sparkles } from "lucide-react";
import { editorialImages } from "@/data/catalog";
import { getServerLocale, getTranslator } from "@/lib/i18n-server";
import { contactInfo } from "@/lib/navigation";
import { buttonVariants } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "MDI Informatique, spécialiste du matériel informatique et gaming à Alger Centre. Découvrez notre approche et nos coordonnées.",
};

export default async function AboutPage() {
  const locale = await getServerLocale();
  const t = getTranslator(locale);
  const address = locale === "ar" ? contactInfo.addressAr : contactInfo.address;

  const values = [
    { Icon: Cpu, title: t("aboutValue1Title"), description: t("aboutValue1Desc") },
    { Icon: MessageSquareText, title: t("aboutValue2Title"), description: t("aboutValue2Desc") },
    { Icon: Sparkles, title: t("aboutValue3Title"), description: t("aboutValue3Desc") },
  ];

  return (
    <div>
      <section className="relative isolate overflow-hidden border-b border-border bg-surface">
        <div className="absolute inset-0 -z-10">
          <Image
            src={editorialImages.desk}
            alt="Espace de travail informatique"
            fill
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
        </div>
        <div className="container-shell py-12 sm:py-16">
          <Breadcrumbs items={[{ label: t("productHome"), href: "/" }, { label: t("navAbout") }]} />
          <p className="eyebrow mt-10">{t("aboutEyebrow")}</p>
          <h1 className="text-balance mt-3 text-4xl font-black tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            {t("aboutTitle")}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {t("aboutLead")}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden border border-border bg-surface-2">
              <Image
                src={editorialImages.gamingRoom}
                alt="MDI Informatique — univers gaming"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-8">
              <div>
                <p className="eyebrow">{t("aboutStoryTitle")}</p>
                <p className="text-pretty mt-3 text-base leading-relaxed text-muted-foreground">
                  {t("aboutStoryText")}
                </p>
              </div>
              <div className="border-t border-border pt-8">
                <p className="eyebrow">{t("aboutMissionTitle")}</p>
                <p className="text-pretty mt-3 text-base leading-relaxed text-muted-foreground">
                  {t("aboutMissionText")}
                </p>
              </div>
              <div>
                <p className="text-sm font-bold">{t("contactInfo")}</p>
                <p className="mt-2 text-sm text-muted-foreground">{address}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {contactInfo.phones.join(" · ")}
                </p>
                <a href={`mailto:${contactInfo.email}`} className="mt-1 block break-all text-sm text-primary hover:underline">
                  {contactInfo.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-y border-border bg-surface/40 pt-0">
        <div className="container-shell">
          <Reveal>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t("aboutValues")}</h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-3">
            {values.map(({ Icon, title, description }) => (
              <StaggerItem key={title}>
                <div className="h-full bg-background p-6">
                  <Icon className="size-5 text-primary" />
                  <h3 className="mt-5 text-base font-extrabold tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-col gap-6 rounded-sm border border-primary/25 bg-primary/5 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <p className="eyebrow">{t("aboutVisitTitle")}</p>
                <p className="mt-2 text-lg font-bold tracking-tight">{t("aboutVisitText")}</p>
              </div>
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "group w-fit shrink-0")}>
                {t("aboutCta")}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
