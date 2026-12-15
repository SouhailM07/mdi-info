import type { Category, Locale, Product, ProductSpec } from "@/types";

export function localizedProductName(product: Product, locale: Locale) {
  return locale === "ar" ? product.nameAr : product.name;
}

export function localizedProductSummary(product: Product, locale: Locale) {
  return locale === "ar" ? product.summaryAr : product.summary;
}

export function localizedProductDescription(product: Product, locale: Locale) {
  return locale === "ar" ? product.descriptionAr : product.description;
}

export function localizedSpecLabel(spec: ProductSpec, locale: Locale) {
  return locale === "ar" ? spec.labelAr : spec.label;
}

export function localizedCategoryName(category: Category, locale: Locale) {
  return locale === "ar" ? category.nameAr : category.name;
}

export function localizedCategoryTagline(category: Category, locale: Locale) {
  return locale === "ar" ? category.taglineAr : category.tagline;
}

export function localizedCategoryDescription(category: Category, locale: Locale) {
  return locale === "ar" ? category.descriptionAr : category.description;
}
