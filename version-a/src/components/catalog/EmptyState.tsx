import React from "react";
import { SearchIcon } from "../ui/icons";
import { Button } from "../ui/Button";

export interface EmptyStateProps {
  query: string;
  onReset: () => void;
}

export function EmptyState({ query, onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-200 bg-white px-6 py-16 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-primary-50 text-primary">
        <SearchIcon width={26} height={26} />
      </span>
      <h3 className="mt-4 text-lg font-bold">Nessun risultato trovato</h3>
      <p className="mt-1 max-w-sm text-ink-muted">
        {query ? (
          <>
            Nessun prodotto corrisponde a «{query}» in questa categoria. Prova
            con un altro termine o azzera i filtri.
          </>
        ) : (
          <>Non ci sono prodotti in questa categoria al momento.</>
        )}
      </p>
      <Button variant="secondary" className="mt-6" onClick={onReset}>
        Azzera filtri
      </Button>
    </div>
  );
}
