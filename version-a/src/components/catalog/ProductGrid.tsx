import { Product } from "@/src/types/product";
import React from "react";
import { ProductCard } from "./ProductCard";

export interface ProductGridProps {
  products: readonly Product[];
  onDetails: (product: Product) => void;
}

export default function ProductGrid({ products, onDetails }: ProductGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {products.map((product, i) => (
        <li
          key={product.id}
          className="animate-fade-up"
          style={{ animationDelay: `${Math.min(i, 6) * 40}ms` }}
        >
          <ProductCard
            product={product}
            onDetails={onDetails}
            priority={i < 3}
          />
        </li>
      ))}
    </ul>
  );
}
