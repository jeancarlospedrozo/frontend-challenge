import type { CategoryFilter, Product } from "../types/product";

const priceFormatter = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  useGrouping: "always",
});

/** Format an amount in euros according to the Italian convention: €1,250.00 */
export function formatPrice(amount: number): string {
  // Intl usa uno spazio non separabile prima del simbolo: lo normalizziamo.
  return priceFormatter.format(amount).replace(/\u00a0/g, " ");
}

const dateFormatter = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}

export function formatAgeRange({
  min,
  max,
}: {
  min: number;
  max?: number;
}): string {
  return max === undefined ? `Da ${min} anni` : `${min}–${max} anni`;
}

export function discountPercent(
  price: number,
  salePrice?: number,
): number | null {
  if (salePrice === undefined || salePrice >= price) return null;
  return Math.round(((price - salePrice) / price) * 100);
}

export function effectivePrice(
  product: Pick<Product, "price" | "salePrice">,
): number {
  return product.salePrice ?? product.price;
}

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export function filterProducts(
  list: readonly Product[],
  query: string,
  category: CategoryFilter,
): Product[] {
  const q = normalize(query);
  return list.filter(
    (p) =>
      (category === "tutti" || p.category === category) &&
      (q === "" || normalize(p.name).includes(q)),
  );
}
