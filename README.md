# Giunti Psychometrics – Landing catalogo

Prueba técnica de **Frontend Developer** para Giunti Psychometrics: una landing de catálogo de productos
(tests psicológicos y cursos de formación para profesionales) de Giunti Psychometrics Italia, construida en dos
stacks distintos que se ven esencialmente iguales. Los textos de la interfaz están en italiano.

Referencia visual: [giuntipsy.com/it-it](https://giuntipsy.com/it-it)

## Versiones

| Carpeta                     | Stack                                                           | Estado    | Documentación                   |
| --------------------------- | --------------------------------------------------------------- | --------- | ------------------------------- |
| [`version-a/`](./version-a) | Next.js 16 (App Router) · Tailwind CSS 4 · TypeScript (strict)  | Lista     | [README](./version-a/README.md) |
| [`version-b/`](./version-b) | Laravel 13 · Blade · Stylus · jQuery · Laravel Mix 6 · BEM      | Lista     | [README](./version-b/README.md) |

Cada versión tiene su propio README con instrucciones de instalación, comandos de desarrollo y build,
versiones de herramientas, supuestos y mejoras propuestas.

## Inicio rápido

### Versión A (Next.js)

Requiere Node.js 24.x y npm 12.x.

```bash
cd version-a
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm start        # sirve el build
```

### Versión B (Laravel)

Requiere PHP 8.3+, Composer 2.x, Node.js 24.x y npm 12.x. No necesita base de datos.

```bash
cd version-b
composer install
npm install
cp .env.example .env
php artisan key:generate
npm run dev          # compila Stylus + JS (o: npm run watch)
php artisan serve    # http://localhost:8000
npm run build        # build de producción (minificado + versionado)
```

## Qué incluye la landing

- **Header** sticky con logo, navegación (Test, Formazione, Risorse, Contatti), buscador, botón _Accedi_ y carrito.
- **Hero** con gradiente de marca y CTA _Esplora il catalogo_.
- **Catálogo** de 12 productos ficticios en 4 categorías, con filtro por categoría (_Tutti_ + pills) y búsqueda
  por nombre, combinables y 100 % client-side. Grilla de 3 / 2 / 1 columnas (desktop / tablet / mobile).
- **Cards** con imagen, badge de formato, autor o docente, edad de aplicación o fecha de inicio, precio original
  tachado y precio con descuento en formato italiano (`1.250,00 €`).
- **Ficha rápida** (_Scopri di più_) en un `<dialog>` nativo y **carrito** lateral persistido en `localStorage`.
- **Formulario de contacto** con validación client-side, errores visibles y estado de éxito (sin backend en la
  Versión A; en la Versión B un endpoint mínimo vuelve a validar en el servidor, sin guardar nada).
- **Footer** con logo, enlaces, redes sociales y copyright.
- **Accesibilidad** según WCAG 2.1 AA: contraste, navegación completa con teclado, foco visible y textos alternativos.

## Identidad visual

| Token    | Valor                                                                        |
| -------- | ---------------------------------------------------------------------------- |
| Primario | `#1B4F8A`                                                                    |
| Texto    | `#0F2D52`                                                                    |
| Acento   | `#0EA5E9` (sobre fondo blanco se usa `#0369A1` para texto, por contraste AA) |
| Fondo    | `#EFF6FF`                                                                    |

## Estructura del repositorio

```
.
├── version-a/   # Next.js + Tailwind CSS + TypeScript
├── version-b/   # Laravel + Blade + Stylus + jQuery + Laravel Mix
└── README.md
```

## Supuestos generales

- Todos los productos, autores, docentes, precios y datos de contacto son ficticios; no se usan nombres de tests
  reales ni material protegido. Las imágenes son de Unsplash.
- Los precios incluyen IVA.
- _Accedi_ y el checkout son solo visuales; el formulario no guarda ni envía datos.

Los supuestos y mejoras de cada implementación están detallados en su propio README.
