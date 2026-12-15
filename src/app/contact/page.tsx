import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone, Send } from "lucide-react";
import { contactInfo } from "@/lib/navigation";
import { getServerLocale, getTranslator } from "@/lib/i18n-server";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ContactForm } from "@/features/contact/contact-form";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez MDI Informatique : 45 Rue Asselah Hocine, Alger Centre. Téléphone, e-mail et formulaire de démonstration.",
};

export default async function ContactPage() {
  const locale = await getServerLocale();
  const t = getTranslator(locale);
  const address = locale === "ar" ? contactInfo.addressAr : contactInfo.address;

  return (
    <div className="container-shell py-10 sm:py-14">
      <Breadcrumbs items={[{ label: t("productHome"), href: "/" }, { label: t("navContact") }]} />

      <div className="mb-10 mt-6 max-w-2xl">
        <p className="eyebrow">{t("contactEyebrow")}</p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] sm:text-5xl">{t("contactTitle")}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("contactSubtitle")}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="flex flex-col gap-6">
          <Reveal>
            <div className="border border-border bg-surface p-6 sm:p-7">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-primary">
                {t("contactInfo")}
              </p>
              <div className="mt-6 flex flex-col gap-5">
                <InfoRow icon={<MapPin className="size-4" />} label={t("contactAddress")}>
                  <span>{address}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{t("contactDirections")}</span>
                </InfoRow>
                {contactInfo.phones.map((phone) => (
                  <InfoRow key={phone} icon={<Phone className="size-4" />} label={t("contactPhone")}>
                    <a
                      href={`tel:+213${phone.replace(/\s/g, "").replace(/^0/, "")}`}
                      className="font-semibold transition-colors hover:text-primary"
                    >
                      {phone}
                    </a>
                  </InfoRow>
                ))}
                <InfoRow icon={<Mail className="size-4" />} label={t("contactEmail")}>
                  <a href={`mailto:${contactInfo.email}`} className="break-all font-semibold transition-colors hover:text-primary">
                    {contactInfo.email}
                  </a>
                </InfoRow>
                <InfoRow icon={<Clock3 className="size-4" />} label={t("contactHours")}>
                  <span className="text-sm text-muted-foreground">{t("contactHoursValue")}</span>
                </InfoRow>
              </div>

              <div className="mt-7 flex flex-col gap-2 sm:flex-row">
                <a
                  href={`tel:+213${contactInfo.phones[0].replace(/\s/g, "").replace(/^0/, "")}`}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-sm bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <Phone className="size-4" />
                  {t("contactCall")}
                </a>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-sm border border-border px-4 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
                >
                  <Send className="size-4 rtl:rotate-180" />
                  {t("contactEmailAction")}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative min-h-60 overflow-hidden border border-border bg-surface-2">
              <div className="grid-lines absolute inset-0 opacity-60" />
              <div className="lime-glow absolute inset-0 opacity-40" />
              <div className="absolute inset-0 grid place-items-center p-6 text-center">
                <div>
                  <span className="mx-auto grid size-12 place-items-center rounded-full border border-primary/40 bg-background/80 text-primary backdrop-blur">
                    <MapPin className="size-5" />
                  </span>
                  <p className="mt-4 text-sm font-bold">{t("contactMapTitle")}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{address}</p>
                  <p className="mt-3 text-[0.65rem] uppercase tracking-wider text-primary">
                    {t("contactMapNote")}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="border border-border bg-surface p-6 sm:p-8">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-primary">
              {t("contactFormTitle")}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">{t("contactFormSubtitle")}</p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-[2px] border border-border bg-surface-2 text-primary">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </p>
        <div className="mt-1 text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
