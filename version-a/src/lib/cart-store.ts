/**
 * Store del carrello persistito in localStorage, consumato con useSyncExternalStore.
 * Sul server (e al primo render di idratazione) il carrello è vuoto.
 */
export interface CartLine {
  id: string;
  quantity: number;
}

const STORAGE_KEY = "gp-cart-v1";
const EMPTY: readonly CartLine[] = Object.freeze([]);

let lines: readonly CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      lines = parsed.filter(
        (l): l is CartLine =>
          typeof l === "object" &&
          l !== null &&
          typeof l.id === "string" &&
          Number.isInteger(l.quantity) &&
          l.quantity > 0,
      );
    }
  } catch {
    lines = EMPTY;
  }
}

function commit(next: readonly CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage non disponibile: il carrello resta in memoria */
  }
  listeners.forEach((l) => l());
}

export const cartStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        loaded = false;
        load();
        listener();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot(): readonly CartLine[] {
    load();
    return lines;
  },
  getServerSnapshot(): readonly CartLine[] {
    return EMPTY;
  },
  add(id: string) {
    load();
    const existing = lines.find((l) => l.id === id);
    commit(
      existing
        ? lines.map((l) =>
            l.id === id ? { ...l, quantity: l.quantity + 1 } : l,
          )
        : [...lines, { id, quantity: 1 }],
    );
  },
  setQuantity(id: string, quantity: number) {
    load();
    commit(
      quantity <= 0
        ? lines.filter((l) => l.id !== id)
        : lines.map((l) => (l.id === id ? { ...l, quantity } : l)),
    );
  },
  remove(id: string) {
    load();
    commit(lines.filter((l) => l.id !== id));
  },
  clear() {
    commit(EMPTY);
  },
};
