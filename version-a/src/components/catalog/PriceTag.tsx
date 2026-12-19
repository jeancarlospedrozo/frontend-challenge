import { discountPercent, formatPrice } from "@/src/lib/format";
import React from "react";

export interface PriceTagProps {
  price: number;
  salePrice?: number;
  size?: "md" | "lg";
}

export function PriceTag({ price, salePrice, size }: PriceTagProps) {
  const discount = discountPercent(price, salePrice);
  const finalPrice =
    discount !== null && salePrice !== undefined ? salePrice : price;
  const main = size === "lg" ? "text-3xl" : "text-2xl";

  return (
    <div className="flex flex-col whitespace-nowrap">
      {discount !== null ? (
        <span className="flex items-center gap-2 text-sm">
          <span className="text-ink-muted line-through decoration-ink-muted/60">
            <span className="sr-only">Prezzo di listino: </span>
            {formatPrice(price)}
          </span>
          <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-xs font-bold text-rose-700">
            −{discount}%
          </span>
        </span>
      ) : (
        <span className="text-sm text-ink-muted">Prezzo</span>
      )}
      <span
        className={`${main} font-extrabold tracking-tight text-ink tabular-nums`}
      >
        {discount !== null && (
          <span className="sr-only">Prezzo scontato: </span>
        )}
        {formatPrice(finalPrice)}
      </span>
      <span className="text-[0.7rem] text-ink-muted">IVA inclusa</span>
    </div>
  );
}
