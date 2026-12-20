/** Formattazione italiana, speculare a App\Support\Format (PHP). */
const priceFormatter = new Intl.NumberFormat('it-IT', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  // Senza "always", it-IT non raggruppa i numeri a 4 cifre (1250,00 €).
  useGrouping: 'always',
});

/** 1250 → "1.250,00 €" */
export function formatPrice(amount) {
  return priceFormatter.format(amount).replace(/\u00a0/g, ' ');
}

/** Minuscolo e senza accenti, per una ricerca tollerante. */
export function normalize(value) {
  return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}
