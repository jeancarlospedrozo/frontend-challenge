"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import { CategoryFilter } from "../types/product";

interface CatalogContextProps {
  query: string;
  setQuery: (q: string) => void;
  category: CategoryFilter;
  setCategory: (c: CategoryFilter) => void;
  reset: () => void;
}

const CatalogContext = createContext<CatalogContextProps | null>(null);

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("tutti");

  const value = useMemo<CatalogContextProps>(
    () => ({
      query,
      setQuery,
      category,
      setCategory,
      reset: () => {
        setQuery("");
        setCategory("tutti");
      },
    }),
    [query, category],
  );

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextProps {
  const ctx = useContext(CatalogContext);
  if (!ctx)
    throw new Error("useCatalog deve essere usato dentro <CatalogProvider>");
  return ctx;
}
