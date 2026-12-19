"use client";

import React, { useEffect, useState } from "react";
import { Button, ButtonSize } from "../ui/Button";
import { useCart } from "@/src/context/CartContext";
import { CartIcon, CheckIcon } from "../ui/icons";

export interface AddToCartButtonProps {
  productId: string;
  productName: string;
  size?: ButtonSize;
  className?: string;
}

export function AddToCartButton({
  productId,
  productName,
  size,
  className,
}: AddToCartButtonProps) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 1600);
    return () => window.clearTimeout(t);
  }, [added]);

  return (
    <Button
      size={size}
      className={`${className} ${added ? "bg-emerald-600!" : ""}`}
      onClick={() => {
        add(productId);
        setAdded(true);
      }}
      aria-label={`Aggiungi al carrello: ${productName}`}
    >
      {added ? (
        <CheckIcon width={18} height={18} />
      ) : (
        <CartIcon width={18} height={18} />
      )}
      {added ? "Aggiunto" : "Aggiungi al carrello"}
    </Button>
  );
}
