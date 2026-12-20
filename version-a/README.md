# Giunti Psychometrics – Landing catalogo · Versión A (Next.js)

Landing de catálogo de productos (tests psicológicos y cursos de formación) de Giunti Psychometrics Italia,
construida con **Next.js (App Router) · Tailwind CSS · TypeScript (strict)**. Los textos de la interfaz están en italiano.

## Versiones utilizadas

| Herramienta    | Versión                        |
| -------------- | ------------------------------ |
| Node.js        | 24.20.0                        |
| npm            | 12.0.2                         |
| Next.js        | 16.5.3 (App Router, Turbopack) |
| React          | 19.3                           |
| Tailwind CSS   | 4.3                            |
| TypeScript     | 5.x (`strict: true`)           |
| PHP / Composer | No aplica a esta versión       |

## Instalación y ejecución

```bash
cd version-a
npm install

# Desarrollo (http://localhost:3000)
npm run dev

# Build de producción y servidor
npm run build
npm start

# Calidad
npm run lint
npx tsc --noEmit
```

## Estructura

```
src/
├── app/                 # layout raíz, página y estilos globales (tokens de marca con @theme)
├── components/
│   ├── layout/          # TopBar, Header, MobileMenu, Footer, Logo
│   ├── sections/        # Hero, TrustStrip, Catalog, TrainingBanner, Resources, ContactForm
│   ├── catalog/         # ProductCard, ProductGrid, CategoryFilter, FormatBadge, PriceTag,
│   │                    # ProductMeta, LevelBadge, AddToCartButton, ProductQuickView, EmptyState
│   ├── cart/            # CartButton (contador), CartDrawer
│   └── ui/              # Button, SearchInput, Dialog, FormField, Icons, SocialIcons
├── context/             # CartContext (carrito), CatalogContext (búsqueda + categoría)
├── data/                # products.ts, categories.ts, navigation.ts (constantes tipadas)
├── lib/                 # format.ts (precios/fechas/filtro), validation.ts, cart-store.ts, scroll.ts
└── types/               # Product (unión discriminada Test | Corso), Category, ProductFormat
```

- Los datos viven en `src/data` como constantes tipadas; ningún dato está hardcodeado en JSX.
- `Product` es una unión discriminada (`kind: "test" | "course"`): los tests tienen `author`, `ageRange` y `level`;
  los cursos `teacher`, `startDate` y `durationHours`. TypeScript garantiza que cada card muestre el dato correcto.
- `page.tsx` es un Server Component que compone las secciones; solo lo interactivo es Client Component.
- Los precios se formatean con `Intl.NumberFormat("it-IT")` + `useGrouping: "always"`, para que también los
  importes de 4 cifras lleven separador de miles (`1.250,00 €`; por defecto `it-IT` mostraría `1250,00 €`).

## Funcionalidades

- **Header** sticky con logo, navegación (Test, Formazione, Risorse, Contatti), buscador, botón _Accedi_ (solo visual),
  carrito con contador y menú hamburguesa en mobile.
- **Hero** con gradiente de marca, CTA _Esplora il catalogo_ y datos clave.
- **Catálogo**: 12 productos ficticios en 4 categorías; filtro por pills (_Tutti_ + categorías) y búsqueda por nombre,
  combinables y 100% client-side. Grilla de 3 / 2 / 1 columnas (desktop / tablet / mobile).
- **Card**: imagen, badge de formato (color + ícono por formato), categoría, nivel de cualificación, nombre,
  autor/docente, edad de aplicación (tests) o fecha de inicio y duración (cursos), precio de lista tachado,
  precio con descuento destacado y % de descuento, _Aggiungi al carrello_ y _Scopri di più_.
- **Formulario de contacto** con validación client-side (on blur y al enviar), mensajes de error visibles,
  foco al primer campo inválido y estado de éxito (envío simulado, sin backend).
- **Footer** con logo, columnas de enlaces, redes sociales y copyright.

## Accesibilidad (WCAG 2.1 AA)

- Skip link, landmarks (`header`, `nav`, `main`, `footer`) y jerarquía de títulos coherente.
- Contraste AA: el acento `#0EA5E9` no alcanza 4.5:1 sobre blanco, así que se usa solo en elementos decorativos
  o sobre fondos oscuros; para texto sobre blanco se usa la variante `#0369A1` (`accent-strong`).
- Todo es operable con teclado; foco visible en todos los controles (`:focus-visible`).
- Filtros con `aria-pressed`, conteo de resultados en una región `aria-live`, anuncio al agregar al carrito.
- Carrito y ficha rápida usan `<dialog>` nativo (`showModal`): trap de foco, cierre con Esc y resto de la página inert.
- Campos con `label`, `aria-invalid` y `aria-describedby` hacia el mensaje de error.
- Textos alternativos en todas las imágenes; se respeta `prefers-reduced-motion`.

## Supuestos

- Todos los productos, autores, docentes, precios y datos de contacto son ficticios. Las imágenes son de Unsplash.
- Los precios incluyen IVA. Un producto sin `salePrice` no tiene descuento y muestra un solo precio.
- La búsqueda filtra por nombre del producto (sin distinguir mayúsculas ni acentos) y se combina con la categoría activa.
- _Accedi_ y _Procedi al checkout_ son solo visuales. El formulario no envía datos: simula el envío.
- La navegación apunta a anclas de la misma landing: _Test_ → catálogo, _Formazione_ → sección de formación,
  _Risorse_ → explicación de los niveles de cualificación, _Contatti_ → formulario.
- El año del copyright es una constante (`COPYRIGHT_YEAR`), para que la página siga siendo estática
  (con `cacheComponents`, leer la fecha actual en el render la volvería dinámica).

## Mejoras respecto de la referencia (giuntipsy.com/it-it)

1. **Precio visible en la card**, con jerarquía clara: precio final grande, precio de lista tachado y % de descuento.
   La referencia no muestra precios en el listado.
2. **Carrito funcional**: contador en el header, drawer lateral con cantidades, ahorro total, barra de progreso
   hacia el envío gratuito y persistencia en `localStorage` (sincronizado entre pestañas).
3. **Nivel de cualificación (A/B/C) en cada test** y una sección que lo explica. En la referencia este requisito
   de compra solo aparece en el footer.
4. **Filtros con contador por categoría**, que se actualiza según la búsqueda activa, y estado vacío con
   _Azzera filtri_.
5. **Ficha rápida** (_Scopri di più_) con descripción, datos clave y compra, sin salir del catálogo.
6. **Un solo hero** con mensaje y CTA claros, en lugar de banners promocionales apilados.
7. **Todo en italiano**: la referencia mezcla italiano, inglés y español ("Toggle Nav", "Teléfono").
8. **Rendimiento**: página prerenderizada como estática, imágenes optimizadas con `next/image` (`sizes` responsivos),
   fuente autoalojada con `next/font` y JavaScript de cliente solo donde hace falta.

## Próximos pasos propuestos

- Página de detalle por producto (`/prodotti/[slug]`) con `generateStaticParams` y metadatos SEO/JSON-LD.
- Sincronizar filtro y búsqueda con la URL (`?categoria=…&q=…`) para poder compartir enlaces.
- Ordenamiento (precio, novedad) y filtros por formato y edad.
- Tests unitarios (`lib/format`, `lib/validation`) con Vitest y e2e con Playwright.
