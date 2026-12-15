import { Headphones, MapPin, ShieldCheck, Wrench } from "lucide-react";
import type { Locale } from "@/types";
import { getTranslator } from "@/lib/i18n-server";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";

export function WhyMdi({ locale }: { locale: Locale }) {
  const t = getTranslator(locale);
  const items = [
    { Icon: Wrench, title: t("why1Title"), description: t("why1Desc") },
    { Icon: Headphones, title: t("why2Title"), description: t("why2Desc") },
    { Icon: ShieldCheck, title: t("why3Title"), description: t("why3Desc") },
    { Icon: MapPin, title: t("why4Title"), description: t("why4Desc") },
  ];

  return (
    <section className="section-pad">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow={t("whyEyebrow")}
            title={t("whyTitle")}
            subtitle={t("whySubtitle")}
          />
        </Reveal>
        <Stagger className="mt-10 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ Icon, title, description }, index) => (
            <StaggerItem key={title}>
              <div className="group h-full bg-background p-6 transition-colors hover:bg-surface">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-[2px] border border-border bg-surface-2 text-primary transition-colors group-hover:border-primary/40">
                    <Icon className="size-4" />
                  </span>
                  <span className="text-3xl font-black text-border">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-base font-extrabold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
