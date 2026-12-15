import Link from "next/link";
import { ArrowUpRight, Zap } from "lucide-react";
import type { Locale } from "@/types";
import { getTranslator } from "@/lib/i18n-server";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

export function PromoBanner({ locale }: { locale: Locale }) {
  const t = getTranslator(locale);

  return (
    <section className="section-pad pt-0">
      <div className="container-shell">
        <Reveal>
          <div className="relative overflow-hidden border border-primary/25 bg-primary px-6 py-12 text-primary-foreground sm:px-10 sm:py-14">
            <div className="grid-lines absolute inset-0 opacity-20" />
            <div className="absolute -end-16 -top-24 size-80 rounded-full bg-background/10 blur-2xl" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 text-[0.7rem] font-black uppercase tracking-[0.2em]">
                  <Zap className="size-4" />
                  {t("promoEyebrow")}
                </p>
                <h2 className="text-balance mt-4 text-3xl font-black leading-[1.08] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                  {t("promoTitle")}
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed opacity-80">
                  {t("promoSubtitle")}
                </p>
              </div>
              <Link
                href="/shop?promo=1"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "group w-fit shrink-0 border-primary-foreground/40 bg-transparent text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground hover:text-primary",
                )}
              >
                {t("promoCta")}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
