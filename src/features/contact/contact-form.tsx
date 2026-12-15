"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ContactForm() {
  const { t } = useI18n();
  const [sent, setSent] = useState(false);

  const schema = z.object({
    name: z.string().trim().min(2, t("contactName")),
    email: z.string().refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
      message: t("newsletterError"),
    }),
    subject: z.string().trim().min(3, t("contactSubject")),
    message: z.string().trim().min(10, t("contactMessage")),
  });

  type Values = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  function onSubmit() {
    setSent(true);
    reset();
  }

  if (sent) {
    return (
      <div role="status" className="flex items-start gap-3 rounded-sm border border-primary/40 bg-primary/10 p-5">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
        <div>
          <p className="text-sm font-bold text-primary">{t("contactSuccess")}</p>
          <p className="mt-1 text-xs text-muted-foreground">{t("contactFormSubtitle")}</p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-3 text-xs font-bold uppercase tracking-wider text-foreground underline decoration-primary underline-offset-4"
          >
            {t("contactSubmit")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("contactName")} error={errors.name?.message} htmlFor="contact-name">
          <Input id="contact-name" autoComplete="name" aria-invalid={Boolean(errors.name)} {...register("name")} />
        </Field>
        <Field label={t("contactEmail")} error={errors.email?.message} htmlFor="contact-email">
          <Input id="contact-email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} {...register("email")} />
        </Field>
      </div>
      <Field label={t("contactSubject")} error={errors.subject?.message} htmlFor="contact-subject">
        <Input id="contact-subject" aria-invalid={Boolean(errors.subject)} {...register("subject")} />
      </Field>
      <Field label={t("contactMessage")} error={errors.message?.message} htmlFor="contact-message">
        <textarea
          id="contact-message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          placeholder={t("contactMessage")}
          className="flex w-full resize-none rounded-sm border border-input bg-background/60 px-3.5 py-3 text-sm text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground/70 hover:border-muted-foreground/50 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
          {...register("message")}
        />
      </Field>
      <Button type="submit" size="lg" className="w-full sm:w-auto">
        <Send className="size-4 rtl:rotate-180" />
        {t("contactSubmit")}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-xs font-semibold text-foreground">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
