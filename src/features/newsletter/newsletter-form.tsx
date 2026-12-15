"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const { t } = useI18n();
  const [submitted, setSubmitted] = useState(false);

  const schema = z.object({
    email: z.string().refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
      message: t("newsletterError"),
    }),
  });

  type Values = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { email: "" } });

  function onSubmit() {
    setSubmitted(true);
    reset();
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex items-center gap-3 rounded-sm border border-primary/40 bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
      >
        <CheckCircle2 className="size-5 shrink-0" />
        {t("newsletterSuccess")}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-2">
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="flex-1">
          <Input
            type="email"
            autoComplete="email"
            placeholder={t("newsletterPlaceholder")}
            aria-label={t("newsletterPlaceholder")}
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs text-destructive" role="alert">
              {errors.email.message}
            </p>
          ) : null}
        </div>
        <Button type="submit" size="lg" className="shrink-0">
          {t("newsletterSubmit")}
          <ArrowRight className="size-4 rtl:rotate-180" />
        </Button>
      </div>
    </form>
  );
}
