"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, ArrowUpRight, Cpu, MapPin, Sparkles } from "lucide-react";
import { editorialImages } from "@/data/catalog";
import { buttonVariants } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduce ? 0 : 0.11, delayChildren: 0.1 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 26 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  const stats = [
    { Icon: Cpu, value: t("heroStat1"), label: t("heroStat1Label") },
    { Icon: Sparkles, value: t("heroStat2"), label: t("heroStat2Label") },
    { Icon: MapPin, value: t("heroStat3"), label: t("heroStat3Label") },
  ];

  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background">
      <div className="absolute inset-0 -z-10">
        <Image
          src={editorialImages.hero}
          alt="Configuration gaming haut de gamme"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/92 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
        <div className="animate-glow absolute -start-40 -top-52 size-[680px] lime-glow blur-3xl" />
        <div className="grid-lines absolute inset-0 opacity-[0.22] mask-fade-b" />
      </div>

      <div className="container-shell flex min-h-[620px] flex-col justify-center py-20 lg:min-h-[700px] lg:py-24">
        <motion.div initial={reduce ? false : "hidden"} animate="visible" variants={container} className="max-w-2xl">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-[2px] border border-primary/35 bg-primary/10 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              {t("heroBadge")}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-balance mt-6 text-4xl font-black leading-[1.03] tracking-[-0.05em] sm:text-5xl lg:text-[4.25rem]"
          >
            {t("heroTitle")}
          </motion.h1>

          <motion.p
            variants={item}
            className="text-pretty mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            {t("heroSubtitle")}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/shop" className={cn(buttonVariants({ size: "lg" }), "group")}>
              {t("heroPrimary")}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
            <Link
              href="/categories/gaming-pcs"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group")}
            >
              {t("heroSecondary")}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-12 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3"
          >
            {stats.map(({ Icon, value, label }) => (
              <div key={value} className="bg-background/70 px-4 py-4 backdrop-blur-sm">
                <Icon className="mb-2 size-4 text-primary" />
                <p className="text-sm font-bold tracking-tight">{value}</p>
                <p className="mt-0.5 text-[0.68rem] text-muted-foreground">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
