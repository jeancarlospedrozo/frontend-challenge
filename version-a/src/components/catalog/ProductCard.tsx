import { discountPercent } from "@/src/lib/format";
import Image from "next/image";
import FormatBadge from "./FormatBadge";
import { Product } from "@/src/types/product";
import { categories } from "@/src/data/Categories";
import { LevelBadge } from "./LevelBadge";
import ProductMeta from "./ProductMeta";
import { PriceTag } from "./PriceTag";
import { AddToCartButton } from "./AddToCartButton";

export interface ProductCardProps {
  product: Product;
  onDetails: (product: Product) => void;
  priority?: boolean;
}

const categoryLabel = new Map(categories.map((c) => [c.id, c.label]));

export function ProductCard({
  product,
  onDetails,
  priority,
}: ProductCardProps) {
  const discount = discountPercent(product.price, product.salePrice);
  const titleId = `title-${product.id}`;

  return (
    <article
      aria-labelledby={titleId}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-within:ring-2 focus-within:ring-accent/60"
    >
      <div className="relative aspect-16/10 overflow-hidden bg-primary-50">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
          priority={priority}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-ink/40 to-transparent"
          aria-hidden="true"
        />
        <FormatBadge
          format={product.format}
          className="absolute top-3 left-3"
        />
        <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-ink shadow-sm">
              Novità
            </span>
          )}
          {discount !== null && (
            <span className="rounded-full bg-rose-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
              −{discount}%
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-bold tracking-wider text-accent-strong uppercase">
              {categoryLabel.get(product.category)}
            </p>
            {product.kind === "test" && <LevelBadge level={product.level} />}
          </div>
          <h3
            id={titleId}
            className="line-clamp-2 text-lg leading-snug font-bold text-ink"
          >
            {product.name}
          </h3>
        </div>

        <ProductMeta product={product} />

        <div className="mt-auto flex flex-col gap-4 border-t border-slate-100 pt-4">
          <PriceTag price={product.price} salePrice={product.salePrice} />
          <div className="grid gap-2 sm:grid-cols-[1fr_auto] lg:grid-cols-1 xl:grid-cols-[1fr_auto]">
            <AddToCartButton
              productId={product.id}
              productName={product.name}
            />
            <button
              type="button"
              onClick={() => onDetails(product)}
              className="h-11 rounded-full px-4 text-sm font-semibold whitespace-nowrap text-primary transition hover:bg-primary-50"
              aria-label={`Scopri di più: ${product.name}`}
            >
              Scopri di più
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
