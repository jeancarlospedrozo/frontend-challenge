import {
  Category,
  CategoryFilter as CategoryFilterValue,
} from "@/src/types/product";
import React from "react";

export interface CategoryFilterProps {
  categories: readonly Category[];
  value: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
  counts: Record<CategoryFilterValue, number>;
}

export function CategoryFilter({
  categories,
  value,
  onChange,
  counts,
}: CategoryFilterProps) {
  const options: { id: CategoryFilterValue; label: string }[] = [
    { id: "tutti", label: "Tutti" },
    ...categories,
  ];

  return (
    <div
      role="group"
      aria-label="Filtra per categoria"
      className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none]"
    >
      <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
        {options.map((opt) => {
          const active = value === opt.id;
          return (
            <li key={opt.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onChange(opt.id)}
                className={`inline-flex h-10 items-center gap-2 rounded-full pr-2 pl-4 text-sm font-semibold whitespace-nowrap transition ${
                  active
                    ? "bg-primary text-white shadow-md shadow-primary/25"
                    : "bg-white text-ink ring-1 ring-slate-200 ring-inset hover:bg-primary-50 hover:text-primary hover:ring-primary/30"
                }`}
              >
                {opt.label}
                <span
                  className={`grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs tabular-nums ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-surface text-ink-muted"
                  }`}
                >
                  {counts[opt.id]}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
