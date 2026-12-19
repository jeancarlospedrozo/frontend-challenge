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

export interface FooterColumn {
  title: string;
  links: readonly NavLink[];
}

export const footerColumns: readonly FooterColumn[] = [
  {
    title: "Catalogo",
    links: [
      { label: "Test psicologici", href: "#catalogo" },
      { label: "Corsi di formazione", href: "#formazione" },
      { label: "Novità", href: "#catalogo" },
      { label: "Livelli di qualifica", href: "#risorse" },
    ],
  },
  {
    title: "Area clienti",
    links: [
      { label: "Centro assistenza", href: "#contatti" },
      { label: "Spedizioni e resi", href: "#risorse" },
      { label: "Termini e condizioni", href: "#risorse" },
      { label: "Privacy e cookie", href: "#risorse" },
    ],
  },
  {
    title: "Azienda",
    links: [
      { label: "Chi siamo", href: "#risorse" },
      { label: "Lavora con noi", href: "#risorse" },
      { label: "Codice etico", href: "#risorse" },
      { label: "Contatti", href: "#contatti" },
    ],
  },
];

export const COPYRIGHT_YEAR = 2026;
