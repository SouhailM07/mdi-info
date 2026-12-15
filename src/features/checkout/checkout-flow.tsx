"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AlertTriangle, CheckCircle2, MapPin, Truck, UserRound } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { formatDZD } from "@/lib/format";
import { localizedProductName } from "@/lib/localize";
import { getProductBySlug } from "@/data/catalog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/shared/empty-state";
import { useCartStore } from "@/store/cart";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

export function CheckoutFlow() {
  const { t, locale } = useI18n();
  const mounted = useMounted();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const [done, setDone] = useState(false);

  const schema = z.object({
    name: z.string().trim().min(2, t("checkoutName")),
    email: z.string().refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
      message: t("newsletterError"),
    }),
    phone: z.string().trim().min(8, t("checkoutPhone")),
    address: z.string().trim().min(5, t("checkoutAddress")),
    city: z.string().trim().min(2, t("checkoutCity")),
  });

  type Values = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", address: "", city: "" },
  });

  const lines = items
    .map((line) => ({ line, product: getProductBySlug(line.productId) }))
    .filter((entry): entry is { line: typeof entry.line; product: NonNullable<typeof entry.product> } =>
      Boolean(entry.product),
    );
  const subtotal = lines.reduce((sum, { line, product }) => sum + product.price * line.quantity, 0);

  function onSubmit() {
    setDone(true);
    clearCart();
  }

  if (!mounted) return null;

  if (done) {
    return (
      <div className="flex flex-col items-center rounded-sm border border-primary/40 bg-surface px-6 py-16 text-center">
        <div className="mb-5 grid size-14 place-items-center rounded-full bg-primary/15 text-primary">
          <CheckCircle2 className="size-7" />
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight">{t("checkoutSuccessTitle")}</h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          {t("checkoutSuccessText")}
        </p>
        <Button className="mt-7" render={<Link href="/shop" />}>
          {t("checkoutBackShop")}
        </Button>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <EmptyState
        title={t("cartEmpty")}
        description={t("cartEmptyHint")}
        actionLabel={t("cartContinue")}
        actionHref="/shop"
        icon={<AlertTriangle className="size-6" />}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-6">
        <div className="rounded-sm border border-border bg-surface p-5 sm:p-7">
          <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
            <span className="grid size-9 place-items-center rounded-[2px] bg-primary/15 text-primary">
              <UserRound className="size-4" />
            </span>
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-primary">
                01
              </p>
              <h2 className="text-lg font-bold tracking-tight">{t("checkoutStep1")}</h2>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label={t("checkoutName")} error={errors.name?.message} htmlFor="co-name">
              <Input id="co-name" autoComplete="name" aria-invalid={Boolean(errors.name)} {...register("name")} />
            </FormField>
            <FormField label={t("checkoutEmail")} error={errors.email?.message} htmlFor="co-email">
              <Input id="co-email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} {...register("email")} />
            </FormField>
            <FormField label={t("checkoutPhone")} error={errors.phone?.message} htmlFor="co-phone">
              <Input id="co-phone" type="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} {...register("phone")} />
            </FormField>
            <FormField label={t("checkoutCity")} error={errors.city?.message} htmlFor="co-city">
              <Input id="co-city" autoComplete="address-level1" aria-invalid={Boolean(errors.city)} {...register("city")} />
            </FormField>
          </div>
        </div>

        <div className="rounded-sm border border-border bg-surface p-5 sm:p-7">
          <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
            <span className="grid size-9 place-items-center rounded-[2px] bg-primary/15 text-primary">
              <MapPin className="size-4" />
            </span>
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-primary">
                02
              </p>
              <h2 className="text-lg font-bold tracking-tight">{t("checkoutStep2")}</h2>
            </div>
          </div>
          <FormField label={t("checkoutAddress")} error={errors.address?.message} htmlFor="co-address">
            <Input id="co-address" autoComplete="street-address" aria-invalid={Boolean(errors.address)} {...register("address")} />
          </FormField>
          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
            <Truck className="mt-0.5 size-3.5 shrink-0 text-primary" />
            {t("cartDeliveryNote")}
          </p>
        </div>
      </div>

      <aside className="h-fit rounded-sm border border-border bg-surface p-5 sm:p-6 lg:sticky lg:top-24">
        <div className="mb-4 flex items-center gap-3 border-b border-border pb-4">
          <span className="grid size-9 place-items-center rounded-[2px] bg-primary/15 text-primary">
            <CheckCircle2 className="size-4" />
          </span>
          <div>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-primary">03</p>
            <h2 className="text-lg font-bold tracking-tight">{t("checkoutSummary")}</h2>
          </div>
        </div>
        <ul className="flex flex-col gap-3">
          {lines.map(({ line, product }) => (
            <li key={line.productId} className="flex items-center gap-3">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-[2px] bg-surface-2">
                <Image src={product.image} alt="" fill sizes="48px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 text-xs font-semibold">
                  {localizedProductName(product, locale)}
                </p>
                <p className="text-[0.65rem] text-muted-foreground">× {line.quantity}</p>
              </div>
              <span className="text-xs font-bold tabular-nums">
                {formatDZD(product.price * line.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <span className="text-sm text-muted-foreground">{t("cartTotal")}</span>
          <span className="text-xl font-extrabold tabular-nums">{formatDZD(subtotal)}</span>
        </div>
        <p className="mt-1 text-[0.65rem] uppercase tracking-wider text-muted-foreground">
          {t("cartDemoTotal")}
        </p>
        <Button type="submit" size="lg" className="mt-5 w-full">
          {t("checkoutSubmit")}
        </Button>
        <p className="mt-3 text-center text-[0.7rem] leading-relaxed text-muted-foreground">
          {t("checkoutNoPayment")}
        </p>
      </aside>
    </form>
  );
}

function FormField({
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
    <div className={cn("flex flex-col gap-1.5")}>
      <label htmlFor={htmlFor} className="text-xs font-semibold">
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
