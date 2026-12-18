"use client";

import Image from "next/image";

import { Button } from "../ui/Button";
import {
  CartIcon,
  CloseIcon,
  LockIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from "../ui/icons";
import { Dialog } from "../ui/Dialog";
import { effectivePrice, formatPrice } from "@/src/lib/format";
import { useCart } from "@/src/context/CartContext";

const FREE_SHIPPING_THRESHOLD = 50;

export function CartDrawer() {
  const {
    items,
    count,
    subtotal,
    savings,
    isOpen,
    close,
    setQuantity,
    remove,
    lastAdded,
  } = useCart();
  const missing = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <>
      <p className="sr-only" aria-live="polite">
        {lastAdded}
      </p>
      <Dialog
        open={isOpen}
        onClose={close}
        labelledBy="cart-title"
        placement="right"
      >
        <div className="flex h-full flex-col">
          <header className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
            <h2 id="cart-title" className="text-xl font-extrabold">
              Il tuo carrello{" "}
              <span className="font-semibold text-ink-muted">({count})</span>
            </h2>
            <button
              type="button"
              onClick={close}
              className="grid size-10 place-items-center rounded-full text-ink-muted hover:bg-surface hover:text-ink"
              aria-label="Chiudi carrello"
            >
              <CloseIcon />
            </button>
          </header>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-primary-50 text-primary">
                <CartIcon width={28} height={28} />
              </span>
              <p className="text-lg font-bold">Il carrello è vuoto</p>
              <p className="text-sm text-ink-muted">
                Esplora il catalogo e aggiungi test o corsi.
              </p>
              <Button variant="secondary" onClick={close}>
                Continua lo shopping
              </Button>
            </div>
          ) : (
            <>
              <div className="border-b border-slate-100 px-6 py-4">
                <p className="text-sm">
                  {missing > 0 ? (
                    <>
                      Ti mancano <strong>{formatPrice(missing)}</strong> per la
                      spedizione gratuita.
                    </>
                  ) : (
                    <strong className="text-emerald-700">
                      Hai diritto alla spedizione gratuita!
                    </strong>
                  )}
                </p>
                <div
                  className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface"
                  aria-hidden="true"
                >
                  <div
                    className="h-full rounded-full bg-accent transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <ul className="flex-1 divide-y divide-slate-100 overflow-y-auto px-6">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-4 py-5">
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-primary-50">
                      <Image
                        src={product.image.src}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <p className="line-clamp-2 text-sm leading-snug font-semibold">
                          {product.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => remove(product.id)}
                          className="grid size-8 shrink-0 place-items-center rounded-full text-ink-muted hover:bg-rose-50 hover:text-rose-700"
                          aria-label={`Rimuovi ${product.name}`}
                        >
                          <TrashIcon width={16} height={16} />
                        </button>
                      </div>
                      <p className="text-xs text-ink-muted">{product.format}</p>
                      <div className="mt-auto flex items-center justify-between">
                        <div
                          className="flex items-center rounded-full ring-1 ring-slate-200"
                          role="group"
                          aria-label={`Quantità di ${product.name}`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setQuantity(product.id, quantity - 1)
                            }
                            className="grid size-8 place-items-center rounded-full hover:bg-surface"
                            aria-label="Diminuisci quantità"
                          >
                            <MinusIcon width={14} height={14} />
                          </button>
                          <span
                            className="w-7 text-center text-sm font-semibold tabular-nums"
                            aria-live="polite"
                          >
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setQuantity(product.id, quantity + 1)
                            }
                            className="grid size-8 place-items-center rounded-full hover:bg-surface"
                            aria-label="Aumenta quantità"
                          >
                            <PlusIcon width={14} height={14} />
                          </button>
                        </div>
                        <p className="font-bold tabular-nums">
                          {formatPrice(effectivePrice(product) * quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <footer className="space-y-4 border-t border-slate-100 bg-surface/60 px-6 py-5">
                <dl className="space-y-1.5 text-sm">
                  {savings > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <dt>Risparmio</dt>
                      <dd className="font-semibold tabular-nums">
                        −{formatPrice(savings)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between text-base">
                    <dt className="font-semibold">Totale</dt>
                    <dd className="text-xl font-extrabold tabular-nums">
                      {formatPrice(subtotal)}
                    </dd>
                  </div>
                </dl>
                <Button size="lg" className="w-full">
                  <LockIcon width={18} height={18} />
                  Procedi al checkout
                </Button>
                <p className="text-center text-xs text-ink-muted">
                  IVA inclusa · Pagamenti sicuri · Demo: checkout non attivo
                </p>
              </footer>
            </>
          )}
        </div>
      </Dialog>
    </>
  );
}
