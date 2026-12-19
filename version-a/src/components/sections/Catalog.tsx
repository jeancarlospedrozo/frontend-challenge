"use client";

import {
  Category,
  Product,
  CategoryFilter as CategoryFilterValue,
} from "@/src/types/product";
import React, { useMemo, useState } from "react";
import { CloseIcon } from "../ui/icons";
import { useCatalog } from "@/src/context/CatalogContext";
import { filterProducts } from "@/src/lib/format";
import { CategoryFilter } from "../catalog/CategoryFilter";
import ProductGrid from "../catalog/ProductGrid";
import { EmptyState } from "../catalog/EmptyState";
import { ProductQuickView } from "../catalog/ProductQuickView";

export interface CatalogProps {
  products: readonly Product[];
  categories: readonly Category[];
}

export function Catalog({ products, categories }: CatalogProps) {
  const { query, setQuery, category, setCategory, reset } = useCatalog();
  const [selected, setSelected] = useState<Product | null>(null);

  const visible = useMemo(
    () => filterProducts(products, query, category),
    [products, query, category],
  );

  const counts = useMemo(() => {
    const matching = filterProducts(products, query, "tutti");
    const result = { tutti: matching.length } as Record<
      CategoryFilterValue,
      number
    >;
    for (const c of categories)
      result[c.id] = matching.filter((p) => p.category === c.id).length;
    return result;
  }, [products, categories, query]);

  const activeLabel = categories.find((c) => c.id === category)?.label;

  return (
    <section
      id="catalogo"
      aria-labelledby="catalogo-title"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold tracking-wider text-accent-strong uppercase">
            Catalogo
          </p>
          <h2
            id="catalogo-title"
            className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            Test e corsi per ogni ambito
          </h2>
          <p className="mt-3 max-w-2xl text-ink-muted">
            Strumenti validati su campioni italiani e percorsi formativi tenuti
            da esperti. Filtra per area di interesse o cerca per nome.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <CategoryFilter
          categories={categories}
          value={category}
          onChange={setCategory}
          counts={counts}
        />

        <div className="flex flex-wrap items-center gap-3 text-sm text-ink-muted">
          <p aria-live="polite" aria-atomic="true">
            <strong className="text-ink">{visible.length}</strong>{" "}
            {visible.length === 1 ? "prodotto" : "prodotti"}
            {activeLabel && <> in «{activeLabel}»</>}
            {query.trim() && <> per «{query.trim()}»</>}
          </p>
          {query.trim() && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="inline-flex items-center gap-1 rounded-full bg-white py-1 pr-2 pl-3 text-xs font-semibold text-ink ring-1 ring-slate-200 hover:ring-primary/40"
            >
              Ricerca: {query.trim()}
              <CloseIcon width={14} height={14} aria-hidden="true" />
              <span className="sr-only">– rimuovi</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-8">
        {visible.length > 0 ? (
          <ProductGrid products={visible} onDetails={setSelected} />
        ) : (
          <EmptyState query={query.trim()} onReset={reset} />
        )}
      </div>

      <ProductQuickView product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
