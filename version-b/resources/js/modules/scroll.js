/** Porta il catalogo in vista; con onlyIfHidden non scrolla se è già visibile. */
export function scrollToCatalog({ onlyIfHidden = false } = {}) {
  const el = document.getElementById('catalogo');
  if (!el) return;
  if (onlyIfHidden) {
    const { top, bottom } = el.getBoundingClientRect();
    if (top < window.innerHeight * 0.6 && bottom > 120) return;
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}
