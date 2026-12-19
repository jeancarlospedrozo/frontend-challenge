import React from "react";
import { Dialog } from "../ui/Dialog";
import { AddToCartButton } from "./AddToCartButton";
import { PriceTag } from "./PriceTag";
import { LevelBadge, levelDescriptions } from "./LevelBadge";
import ProductMeta from "./ProductMeta";
import { CloseIcon } from "../ui/icons";
import FormatBadge from "./FormatBadge";
import { categories } from "@/src/data/Categories";
import { Product } from "@/src/types/product";
import Image from "next/image";

export interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductQuickView({ product, onClose }: ProductQuickViewProps) {
  const category = categories.find((c) => c.id === product?.category);
  return (
    <Dialog
      open={product !== null}
      onClose={onClose}
      labelledBy="quickview-title"
    >
      {product && (
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-4/3 bg-primary-50 md:aspect-auto md:min-h-full">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              fill
              sizes="(min-width: 768px) 384px, 100vw"
              className="object-cover"
            />
            <FormatBadge
              format={product.format}
              className="absolute top-4 left-4"
            />
          </div>
          <div className="flex flex-col gap-5 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <p className="text-xs font-bold tracking-wider text-accent-strong uppercase">
                {category?.label}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="-mt-2 -mr-2 grid size-10 shrink-0 place-items-center rounded-full text-ink-muted hover:bg-surface hover:text-ink"
                aria-label="Chiudi dettagli"
              >
                <CloseIcon />
              </button>
            </div>
            <h2
              id="quickview-title"
              className="-mt-3 text-2xl leading-tight font-extrabold"
            >
              {product.name}
            </h2>
            <p className="text-ink-muted">{product.description}</p>
            <ProductMeta product={product} />
            {product.kind === "test" && (
              <div className="rounded-xl bg-surface p-4 text-sm">
                <LevelBadge level={product.level} />
                <p className="mt-2 text-ink-muted">
                  {levelDescriptions[product.level]}.
                </p>
              </div>
            )}
            <div className="mt-auto flex flex-col gap-4 border-t border-slate-100 pt-5">
              <PriceTag
                price={product.price}
                salePrice={product.salePrice}
                size="lg"
              />
              <AddToCartButton
                productId={product.id}
                productName={product.name}
                size="lg"
                className="w-full"
              />
            </div>
          </div>
        </div>
      )}
    </Dialog>
  );
}
