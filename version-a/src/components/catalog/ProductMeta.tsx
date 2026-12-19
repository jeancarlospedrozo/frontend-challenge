import { Product } from "@/src/types/product";
import React from "react";
import { CalendarIcon, ClockIcon, PenIcon, UsersIcon } from "../ui/icons";
import { formatAgeRange, formatDate } from "@/src/lib/format";

export default function ProductMeta({ product }: { product: Product }) {
  const item = "flex items-start gap-2";
  const icon = "mt-0.5 shrink-0 text-primary/70";
  return (
    <dl className="space-y-1.5 text-sm text-ink-muted">
      <div className={item}>
        <dt className="sr-only">
          {product.kind === "test" ? "Autore" : "Docente"}
        </dt>
        <PenIcon width={16} height={16} className={icon} />
        <dd className="line-clamp-1">
          {product.kind === "test" ? product.author : product.teacher}
        </dd>
      </div>
      {product.kind === "test" ? (
        <div className={item}>
          <dt className="sr-only">Età di applicazione</dt>
          <UsersIcon width={16} height={16} className={icon} />
          <dd>{formatAgeRange(product.ageRange)}</dd>
        </div>
      ) : (
        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
          <div className={item}>
            <dt className="sr-only">Data di inizio</dt>
            <CalendarIcon width={16} height={16} className={icon} />
            <dd>
              Dal{" "}
              <time dateTime={product.startDate}>
                {formatDate(product.startDate)}
              </time>
            </dd>
          </div>
          <div className={item}>
            <dt className="sr-only">Durata</dt>
            <ClockIcon width={16} height={16} className={icon} />
            <dd>{product.durationHours} ore</dd>
          </div>
        </div>
      )}
    </dl>
  );
}
