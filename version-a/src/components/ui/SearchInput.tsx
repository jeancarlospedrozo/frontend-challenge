import React from "react";
import { CloseIcon } from "./icons";

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  label?: string;
  className?: string;
}

export function SearchInput({
  value,
  onChange,
  onSubmit,
  placeholder,
  label,
  className,
}: SearchInputProps) {
  return (
    <div className={className}>
      {label && <label htmlFor="search">{label}</label>}
      <input
        id="search"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onSubmit={onSubmit}
        placeholder={placeholder}
        className="h-11 w-full rounded-full border border-slate-200 bg-surface/70 pr-10 pl-10 text-sm text-ink placeholder:text-ink-muted/80 transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-accent/20 focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-ink-muted hover:bg-slate-200/70 hover:text-ink"
          aria-label="Cancella ricerca"
        >
          <CloseIcon width={16} height={16} />
        </button>
      )}
    </div>
  );
}
