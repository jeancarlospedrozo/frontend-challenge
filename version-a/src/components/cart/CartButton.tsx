"use client";

import { useCart } from "@/src/context/CartContext";
import { CartIcon } from "../ui/icons";

export function CartButton() {
  const { count, open } = useCart();
  return (
    <button
      type="button"
      onClick={open}
      className="relative grid size-10 place-items-center rounded-full text-ink transition hover:bg-primary-50 hover:text-primary"
      aria-label={
        count > 0
          ? `Carrello, ${count} ${count === 1 ? "articolo" : "articoli"}`
          : "Carrello, vuoto"
      }
    >
      <CartIcon width={22} height={22} />
      {count > 0 && (
        <span
          key={count}
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-accent px-1 text-[0.7rem] font-bold text-ink ring-2 ring-white tabular-nums"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
}
