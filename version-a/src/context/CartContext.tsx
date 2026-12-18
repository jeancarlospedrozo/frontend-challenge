"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Product } from "../types/product";
import { cartStore } from "../lib/cart-store";
import { products } from "../data/product";
import { effectivePrice } from "../lib/format";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  savings: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  /** Ultimo prodotto aggiunto, per l'annuncio accessibile. */
  lastAdded: string | null;
}

const CartContext = createContext<CartContextValue | null>(null);

const productById = new Map(products.map((p) => [p.id, p]));

export function CartProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );
  const [isOpen, setIsOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const add = useCallback((id: string) => {
    cartStore.add(id);
    const name = productById.get(id)?.name;
    setLastAdded(name ? `${name} aggiunto al carrello.` : null);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const items = lines.flatMap((line) => {
      const product = productById.get(line.id);
      return product ? [{ product, quantity: line.quantity }] : [];
    });
    return {
      items,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: items.reduce(
        (sum, i) => sum + effectivePrice(i.product) * i.quantity,
        0,
      ),
      savings: items.reduce(
        (sum, i) =>
          sum + (i.product.price - effectivePrice(i.product)) * i.quantity,
        0,
      ),
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      add,
      setQuantity: cartStore.setQuantity,
      remove: cartStore.remove,
      clear: cartStore.clear,
      lastAdded,
    };
  }, [lines, isOpen, add, lastAdded]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve essere usato dentro <CartProvider>");
  return ctx;
}
