export type Locale = "fr" | "ar";
export type Theme = "dark" | "light";

export interface Category {
  slug: string;
  name: string;
  nameAr: string;
  tagline: string;
  taglineAr: string;
  description: string;
  descriptionAr: string;
  image: string;
}

export interface ProductSpec {
  label: string;
  labelAr: string;
  value: string;
}

export type ProductBadge = "new" | "promo" | "popular";
export type Availability = "in_stock" | "on_order";

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  brand: string;
  categorySlug: string;
  /** Illustrative demo price in DZD. Never presented as a real shop price. */
  price: number;
  oldPrice?: number;
  image: string;
  images: string[];
  summary: string;
  summaryAr: string;
  description: string;
  descriptionAr: string;
  specs: ProductSpec[];
  badge?: ProductBadge;
  /** Illustrative demo availability. Always labelled as demonstration data. */
  availability: Availability;
  popularity: number;
  addedAt: string;
}

export interface CartLine {
  productId: string;
  quantity: number;
}
