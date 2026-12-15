const groupFormatter = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 0,
});

/** Format an illustrative demo amount as Algerian dinars. */
export function formatDZD(value: number): string {
  return `${groupFormatter.format(Math.round(value))} DZD`;
}

/** Short numeric formatting for counts and statistics. */
export function formatNumber(value: number): string {
  return groupFormatter.format(value);
}

export function formatDiscount(oldPrice: number, price: number): number {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}
