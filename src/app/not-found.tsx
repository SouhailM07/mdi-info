"use client";

import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  const { t } = useI18n();

  return (
    <div className="container-shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="grid size-16 place-items-center rounded-full border border-primary/30 bg-primary/10 text-primary">
        <Compass className="size-7" />
      </span>
      <p className="mt-8 text-[0.7rem] font-bold uppercase tracking-[0.25em] text-primary">404</p>
      <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{t("notFoundTitle")}</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        {t("notFoundText")}
      </p>
      <Link href="/" className={cn(buttonVariants({ size: "lg" }), "group mt-8")}>
        <ArrowLeft className="size-4 rtl:rotate-180" />
        {t("notFoundCta")}
      </Link>
    </div>
  );
}
