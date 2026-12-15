import { Mail } from "lucide-react";
import type { Locale } from "@/types";
import { getTranslator } from "@/lib/i18n-server";
import { NewsletterForm } from "@/features/newsletter/newsletter-form";
import { Reveal } from "@/components/shared/reveal";

export function NewsletterSection({ locale }: { locale: Locale }) {
  const t = getTranslator(locale);

  return (
    <section className="border-t border-border bg-surface/50">
      <div className="container-shell grid gap-8 py-16 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-20">
        <Reveal>
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-[2px] border border-primary/30 bg-primary/10 text-primary">
              <Mail className="size-5" />
            </span>
            <div>
              <p className="eyebrow">{t("newsletterEyebrow")}</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {t("newsletterTitle")}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                {t("newsletterSubtitle")}
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <NewsletterForm />
        </Reveal>
      </div>
    </section>
  );
}
