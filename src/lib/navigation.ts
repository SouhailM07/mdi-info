import type { TranslationKey } from "@/i18n/dictionaries";

export interface NavItem {
  href: string;
  labelKey: TranslationKey;
}

/** Centralized primary navigation used by the header, mobile menu and footer. */
export const primaryNav: NavItem[] = [
  { href: "/", labelKey: "navHome" },
  { href: "/shop", labelKey: "navShop" },
  { href: "/categories/gaming-pcs", labelKey: "navComponents" },
  { href: "/categories/graphics-cards", labelKey: "navGaming" },
  { href: "/categories/accessories", labelKey: "navAccessories" },
  { href: "/contact", labelKey: "navContact" },
];

export const secondaryNav: NavItem[] = [
  { href: "/about", labelKey: "navAbout" },
  { href: "/categories", labelKey: "navCategories" },
  { href: "/cart", labelKey: "navOpenCart" },
];

export const componentCategorySlugs = [
  "gaming-pcs",
  "graphics-cards",
  "processors",
  "motherboards",
  "ram",
  "storage",
  "power-supplies",
  "cases",
  "cooling",
];

export const contactInfo = {
  address: "45, Rue Asselah Hocine, Alger Centre (en face l'APN)",
  addressAr: "45، شارع أسلح حسين، وسط الجزائر (مقابل المجلس الشعبي)",
  phones: ["020 11 16 12", "0561 88 86 24"],
  email: "azerlab2011@live.fr",
  arabicDescription: "بيع أجهزة الإعلام الآلي ولوازم الألعاب",
};
