import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Locale } from "@/types";
import { getTranslator } from "@/lib/i18n-server";
import { BrandLogo } from "@/components/shared/brand-logo";
import { categories } from "@/data/catalog";
import { contactInfo, primaryNav } from "@/lib/navigation";
import { localizedCategoryName } from "@/lib/localize";

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/", Icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com/", Icon: FaInstagram },
  { label: "TikTok", href: "https://www.tiktok.com/", Icon: FaTiktok },
];

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getTranslator(locale);
  const address = locale === "ar" ? contactInfo.addressAr : contactInfo.address;

  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-16">
        <div>
          <BrandLogo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {t("footerTagline")}
          </p>
          <div className="mt-5 flex items-center gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} — ${t("footerSocialNote")}`}
                title={t("footerSocialNote")}
                className="grid size-9 place-items-center rounded-[2px] border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="size-3.5" />
              </a>
            ))}
          </div>
        </div>

        <FooterColumn title={t("footerShop")}>
          {primaryNav.map((item) => (
            <FooterLink key={item.href} href={item.href}>
              {t(item.labelKey)}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title={t("footerCategories")}>
          {categories.slice(0, 8).map((category) => (
            <FooterLink key={category.slug} href={`/categories/${category.slug}`}>
              {localizedCategoryName(category, locale)}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title={t("footerContact")}>
          <li className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>{address}</span>
          </li>
          {contactInfo.phones.map((phone) => (
            <li key={phone}>
              <a
                href={`tel:+213${phone.replace(/\s/g, "").replace(/^0/, "")}`}
                className="flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Phone className="size-4 shrink-0 text-primary" />
                {phone}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center gap-2.5 break-all text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-4 shrink-0 text-primary" />
              {contactInfo.email}
            </a>
          </li>
          <li className="pt-2">
            <Link href="/about" className="text-xs font-bold uppercase tracking-wider text-primary hover:underline">
              {t("navAbout")}
            </Link>
          </li>
        </FooterColumn>
      </div>

      <div className="border-t border-border">
        <div className="container-shell flex flex-col gap-2 py-5 text-[0.7rem] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} MDI Informatique. {t("footerRights")}
          </p>
          <p className="text-primary/80">{t("footerDemo")}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-4 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-foreground">{title}</p>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
        {children}
      </Link>
    </li>
  );
}
