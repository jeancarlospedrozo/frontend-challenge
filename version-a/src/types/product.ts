export type CategoryId = "clinica" | "scuola" | "lavoro" | "formazione";

export interface Category {
  id: CategoryId;
  label: string;
}

export type CategoryFilter = CategoryId | "tutti";

export type ProductFormat =
  | "Cartaceo"
  | "Digitale"
  | "Corso online"
  | "In presenza";

interface BaseProduct {
  id: string;
  name: string;
  slug: string;
  category: CategoryId;
  format: ProductFormat;
  description: string;
  image: { src: string; alt: string };
  /** List price in euros. */
  price: number;
  /** Sale price in euros; if absent, there is no promotion. */
  salePrice?: number;
  isNew?: boolean;
}

export interface TestProduct extends BaseProduct {
  kind: "test";
  author: string;
  ageRange: { min: number; max?: number };
  /** Required qualification level for purchase. */
  level: "A" | "B" | "C";
}

export interface CourseProduct extends BaseProduct {
  kind: "course";
  teacher: string;
  /** Data ISO (YYYY-MM-DD). */
  startDate: string;
  durationHours: number;
}

export type Product = TestProduct | CourseProduct;
