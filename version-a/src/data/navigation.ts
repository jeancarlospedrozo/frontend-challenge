export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: readonly NavLink[] = [
  { label: "Test", href: "#catalogo" },
  { label: "Formazione", href: "#formazione" },
  { label: "Risorse", href: "#risorse" },
  { label: "Contatti", href: "#contatti" },
];
