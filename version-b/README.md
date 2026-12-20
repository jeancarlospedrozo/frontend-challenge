# Giunti Psychometrics – Landing catalogo · Versión B (Laravel)

Landing de catálogo de productos (tests psicológicos y cursos de formación) de Giunti Psychometrics Italia,
construida con **Laravel · Blade · Stylus · jQuery · Laravel Mix**, con CSS en **BEM**.
Se ve esencialmente igual que la [Versión A](../version-a) (Next.js); cambia la implementación.
Los textos de la interfaz están en italiano.

## Versiones utilizadas

| Herramienta | Versión |
| --- | --- |
| PHP | 8.3 o superior (probado con 8.5) |
| Composer | 2.x |
| Laravel | 13.x (`laravel/framework: ^13.17`) |
| Node.js | 24.20.0 |
| npm | 12.0.2 |
| Laravel Mix | 6.0.49 (webpack fijado en `~5.106.0`, ver *Notas de build*) |
| Stylus | 0.64 · stylus-loader 7.1 |
| jQuery | 3.8 |

## Instalación y ejecución

```bash
cd version-b

# Dependencias
composer install
npm install

# Entorno
cp .env.example .env
php artisan key:generate

# Desarrollo
npm run dev          # compila Stylus + JS una vez
npm run watch        # o: recompila al guardar
php artisan serve    # http://localhost:8000

# Build de producción (minificado + versionado con mix-manifest)
npm run build

# Tests
php artisan test
```

No hace falta base de datos: sesiones y caché usan el driver `file`.

> En desarrollo los assets no llevan hash (`/js/app.js`, `/css/app.css`). Si un cambio no se ve, recarga
> forzando (Ctrl+Shift+R) o desactiva la caché en DevTools.

## Estructura

```
app/
├── Catalog/             # Product (value object test | corso), Category, CatalogRepository
├── Http/Controllers/    # HomeController (landing), ContactController (POST /contatti)
├── Http/Requests/       # ContactRequest: mismas reglas que la validación jQuery
├── Providers/           # AppServiceProvider (registra CatalogRepository)
└── Support/Format.php   # precios (1.250,00 €), fechas en italiano, rango de edad
config/site.php          # navegación, contactos, hero, footer, niveles A/B/C
resources/
├── data/catalog.php     # 12 productos ficticios en 4 categorías
├── views/
│   ├── layouts/app.blade.php      # layout con @yield / @stack
│   ├── pages/home.blade.php       # compone las secciones
│   ├── partials/                  # top-bar, header, footer, quickview, cart-drawer
│   ├── sections/                  # hero, trust-strip, catalog, training, resources, contact
│   └── components/                # componentes Blade anónimos reutilizables (<x-…>):
│                                  # product-card, price-tag, format-badge, level-badge,
│                                  # product-meta, add-to-cart, button, icon, logo,
│                                  # search-input, form-field, social-icons
├── stylus/
│   ├── app.styl         # entry: importa settings, base y todos los blocks
│   ├── settings/        # variables (tokens de marca, breakpoints) y mixins (mq, ring, line-clamp…)
│   ├── base/            # fuente, reset, layout (.container, .section), utilidades, animaciones
│   └── blocks/          # un archivo por bloque BEM
└── js/
    ├── app.js           # entry: inicializa los módulos al cargar el DOM
    └── modules/         # header, dialog, catalog, quickview, cart, contact, format, scroll
webpack.mix.js           # Stylus → public/css/app.css · JS → public/js/app.js
```

`public/css/app.css` y `public/js/app.js` se generan con Mix: no se editan a mano.

### Decisiones

- **Datos fuera de las vistas**: los productos están en `resources/data/catalog.php` y se exponen a través de
  `CatalogRepository` (singleton). En un proyecto real, esta clase consultaría Magento o una API headless sin tocar
  las vistas. `Product` valida en el constructor que un test tenga autor, edad y nivel, y un curso docente, fecha y
  duración (el equivalente a la unión discriminada de TypeScript en la Versión A).
- **Blade**: un layout (`@extends`, `@section`, `@yield`, `@stack`), una vista de página, *partials* por sección
  (`@include`) y **componentes anónimos** para las piezas reutilizables, con `@props` y `$attributes`.
- **BEM**: bloques como `product-card`, `price`, `format-badge`, `filter`, `cart`, `cart-item`, `field`;
  modificadores como `btn--secondary`, `format-badge--digital`, `filter__pill--active`, `header--scrolled`.
  Las clases `js-*` son solo *hooks* para jQuery y nunca llevan estilos; `u-*` son utilidades.
- **jQuery**: un módulo por responsabilidad. El catálogo se renderiza completo en el servidor (SEO, funciona sin JS)
  y jQuery solo muestra/oculta tarjetas según categoría + búsqueda.
- **Logo**: SVG en línea dentro de `components/logo.blade.php` (sin archivos de imagen); el modificador
  `logo--light` lo adapta a fondos oscuros.

## Funcionalidades

- **Header** sticky con logo, navegación (Test, Formazione, Risorse, Contatti), buscador, *Accedi* (solo visual),
  carrito con contador y menú hamburguesa en mobile (Esc lo cierra y devuelve el foco).
- **Hero** con gradiente de marca, patrón de puntos en CSS (`hero__decor--dots`), CTA *Esplora il catalogo* y
  datos clave.
- **Catálogo**: 12 productos en 4 categorías; pills *Tutti* + categorías y búsqueda por nombre (sin distinguir
  mayúsculas ni acentos), combinables y 100 % client-side. Contador por categoría que refleja la búsqueda,
  resumen en región `aria-live` y estado vacío con *Azzera filtri*. Grilla 3 / 2 / 1 columnas.
- **Card**: imagen (`srcset` + `lazy`), badge de formato (color + ícono), categoría, nivel de cualificación,
  nombre, autor/docente, edad (tests) o fecha de inicio y duración (cursos), precio de lista tachado, precio final
  destacado y % de descuento, *Aggiungi al carrello* y *Scopri di più*.
- **Ficha rápida** (*Scopri di più*): un único `<dialog id="quickview">` nativo
  (`partials/quickview.blade.php`); el contenido de cada producto lo pre-renderiza Blade en un
  `<template id="quickview-{id}">` y `modules/quickview.js` lo clona al abrir y lo vacía al cerrar.
- **Carrito**: drawer lateral con cantidades, ahorro, barra hacia el envío gratuito, persistencia en `localStorage`
  y sincronización entre pestañas (misma clave que la Versión A).
- **Formulario de contacto**: validación jQuery (on blur, luego en vivo, y al enviar), errores visibles, foco al
  primer campo inválido y estado de éxito. Si es válido se envía por AJAX a `POST /contatti`, donde
  `ContactRequest` vuelve a validar con las mismas reglas (los datos no se guardan). **Sin JavaScript** el formulario
  también funciona: POST clásico, errores de Laravel en los mismos campos y mensaje de éxito por *flash*.
- **Footer** con logo, columnas de enlaces, redes sociales y copyright.

## Accesibilidad (WCAG 2.1 AA)

- Skip link, landmarks y jerarquía de títulos coherente.
- Contraste AA: el acento `#0EA5E9` se usa solo decorativo o sobre fondos oscuros; para texto sobre blanco,
  `#0369A1` (`$accent-strong`).
- Todo operable con teclado y con foco visible (`:focus-visible`).
- Filtros con `aria-pressed`; anuncios `aria-live` para resultados y para "añadido al carrello".
- Carrito y ficha rápida con `<dialog>` + `showModal()`: trap de foco, Esc, resto de la página inerte y retorno del
  foco al botón que los abrió.
- Campos con `label`, `aria-invalid` y `aria-describedby` hacia el error o la ayuda.
- `alt` en todas las imágenes de contenido; se respeta `prefers-reduced-motion`.

## Notas de build

- **webpack fijado en `~5.106.0`**: Laravel Mix 6 importa `webpack/lib/SizeFormatHelpers`, que webpack eliminó
  después de la 5.106. Con `overrides` en `package.json` se fija una versión compatible.
- **Sin barra de progreso**: el plugin `webpackbar` que trae Mix no pasa la validación de opciones de webpack
  reciente; se quita en `webpack.mix.js` (`mix.override`). Es solo cosmético.
- La fuente Plus Jakarta Sans es *self-hosted* (`@fontsource-variable`): Mix copia el `.woff2` a `public/fonts`.
- En producción `mix.version()` añade un hash a los assets; Blade los resuelve con `mix()`.
- `.npmrc` desactiva los scripts de instalación de npm (`ignore-scripts=true`) y activa `audit`.
- `resources/css/app.css` y las dependencias `vite`, `laravel-vite-plugin`, `tailwindcss` y `@tailwindcss/vite`
  vienen de la plantilla de Laravel y **no se usan**: el build es solo Mix + Stylus.

## Supuestos

- Todos los productos, autores, docentes, precios y datos de contacto son ficticios. Imágenes de Unsplash.
- Precios con IVA incluido. Un producto sin `sale_price` no tiene descuento y muestra un solo precio.
- *Accedi* y *Procedi al checkout* son solo visuales.
- El enunciado pide un formulario sin backend; aquí hay un endpoint mínimo que solo valida y responde, para que la
  validación sea coherente en cliente y servidor y el formulario funcione sin JS. No guarda ni envía nada.
- La navegación apunta a anclas de la misma landing (igual que en la Versión A).

## Estado de verificación

- `npm run dev` y `npm run watch` compilan Stylus y JS sin errores.
- `php artisan serve` sirve la landing completa en `http://localhost:8000` (PHP 8.5, Laravel 13).
- La ficha rápida (*Scopri di più*) abre correctamente.
- `php artisan test` pasa (2 tests de ejemplo de la plantilla).

## Mejoras propuestas

- Tests: Feature tests de PHPUnit (`GET /` renderiza 12 cards; `POST /contatti` devuelve 422 con los mensajes
  italianos) y tests de los módulos jQuery con Vitest + jsdom.
- Quitar lo que sobra de la plantilla (`resources/css/`, dependencias de Vite/Tailwind, migraciones y modelo `User`).
- Página de detalle por producto (`/prodotti/{slug}`) con metadatos SEO y JSON-LD.
- Sincronizar filtro y búsqueda con la URL (`?categoria=…&q=…`) vía `history.replaceState`.
- Ordenamiento (precio, novedad) y filtros por formato y edad.
- Migrar el build a Vite (el estándar actual de Laravel); Mix se usa porque lo pide el enunciado.
