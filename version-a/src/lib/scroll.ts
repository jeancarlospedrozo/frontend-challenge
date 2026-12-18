export function scrollToCatalog({ onlyIfHidden = false } = {}) {
  const el = document.getElementById("catalogo");
  if (!el) return;
  if (onlyIfHidden) {
    const { top, bottom } = el.getBoundingClientRect();
    if (top < window.innerHeight * 0.6 && bottom > 120) return;
  }
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}
