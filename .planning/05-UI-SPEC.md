---
phase: 5
name: Casos de Estudio / Resultados Diseñados (HU-EKOLabs-04)
status: approved
reviewed_at: 2026-11-23T16:00:00Z
design_system: none
created: 2026-11-23
reference_visual: media_1795467575306_343b7292.jpg
---

# UI-SPEC: Phase 5 — Casos de Estudio / Resultados Diseñados (`#proyectos`)

## 1. Design System & Stack

- **Tool:** `none` (HTML5 semántico, CSS Grid/Flexbox nativo, CSS Custom Properties existentes en `src/styles/main.css`)
- **External Dependencies:** Ninguna. Cero librerías externas de UI o carrusel.
- **Files Covered:**
  - `src/index.html` (reemplazo del placeholder `#proyectos` por la estructura de cabecera + grid de 3 tarjetas de casos de estudio)
  - `src/styles/main.css` (estilos de `.projects-header`, `.projects-eyebrow`, `.projects-grid`, `.project-card`, `.project-card__media`, `.project-card__img`, `.project-card__body`, `.project-card__category`, `.project-card__title`, `.project-card__desc` y media queries)
  - `src/assets/project-saas.webp`, `src/assets/project-ecommerce.webp`, `src/assets/project-mobile.webp` (3 renders 3D dark-mode optimizados en relación `16:10`)
  - `test/hu-ekolabs-04.spec.js` (suite E2E Playwright para los 4 escenarios Gherkin)

---

## 2. Layout & Breakpoint Contract

- **Container:** `.container` (`max-width: 1200px`, centrado con `margin-inline: auto`, padding lateral `--space-4` en móvil y `--space-6` en tablet/escritorio).
- **Section Spacing:** Hereda `.section` de `src/styles/main.css` (`--space-8` / `32px` vertical en `< 1024px`; `--space-16` / `64px` vertical en `>= 1024px`).
- **Spacing Scale:** Escala de 8 puntos de `:root` (`--space-2: 8px`, `--space-4: 16px`, `--space-6: 24px`, `--space-8: 32px`, `--space-12: 48px`, `--space-16: 64px`).

### Breakpoints de la Sección `#proyectos`

1. **Móvil y Tablet (`< 1024px`, verificado en `375x812` y `768x1024`):**
   - `.projects-grid`:
     ```css
     display: grid;
     grid-template-columns: 1fr;
     gap: var(--space-6); /* 24px */
     align-items: stretch;
     ```
   - `.project-card`: `width: 100%; max-width: 100%;`
   - `.project-card__media`: mantiene `aspect-ratio: 16 / 10; width: 100%;` intacto.
   - Sin desbordamiento horizontal (`scrollWidth <= innerWidth`).

2. **Escritorio (`>= 1024px`, verificado en `1024x768` y `1440x900`):**
   - `.projects-grid`:
     ```css
     display: grid;
     grid-template-columns: repeat(3, 1fr);
     gap: var(--space-6); /* 24px */
     align-items: stretch;
     ```
   - Las 3 tarjetas comparten exactamente el mismo ancho (`repeat(3, 1fr)`) y la misma altura (`align-items: stretch`), creciendo de forma flexible y uniforme si alguna descripción supera las 3 líneas de texto (Escenario 3).

---

## 3. Color & Contrast Contract (WCAG AA >= 4.5:1)

Tokens heredados de `:root` en `src/styles/main.css`:

| Elemento | Token / Valor | Fondo | Contraste Estimado | Cumplimiento |
|---|---|---|---|---|
| Fondo sección `#proyectos` | `--bg-canvas` (`#0B0B14`) | — | — | Base |
| Eyebrow `"PORTAFOLIO & CASOS DE ÉXITO"` | `--accent-cyan` (`#22D3EE`) | `#0B0B14` | ~10.8:1 | WCAG AAA |
| Titular `<h2>` | `--text-primary` (`#F8FAFC`) | `#0B0B14` | ~17.5:1 | WCAG AAA |
| Subtítulo sección | `--text-secondary` (`#94A3B8`) | `#0B0B14` | ~7.5:1 | WCAG AAA (`>= 4.5:1`) |
| Superficie `.project-card` | `--bg-surface` (`#131222`) | `#0B0B14` | — | Card surface |
| Borde `.project-card` | `--border-subtle` (`rgba(255, 255, 255, 0.08)`) | `#0B0B14` | — | Decorativo |
| Fondo contenedor imagen `.project-card__media` | `--bg-visual` (`#06060D`) | `#131222` | — | Media frame |
| Categoría `.project-card__category` | `--accent-magenta` (`#D946EF`) | `#131222` | ~6.4:1 | WCAG AA (`>= 4.5:1`) |
| Título tarjeta `<h3>` | `--text-primary` (`#F8FAFC`) | `#131222` | ~16.2:1 | WCAG AAA |
| Descripción tarjeta `<p>` | `--text-secondary` (`#94A3B8`) | `#131222` | ~6.9:1 | WCAG AAA (`>= 4.5:1`) |

---

## 4. Typography & Component Anatomy

Escala tipográfica coherente con `src/styles/main.css` (`--font-regular: 400`, `--font-semibold: 600`):
- `var(--text-sm)` (`0.875rem`) — Eyebrow de sección y categoría de tarjeta (`.project-card__category`)
- `var(--text-base)` (`1rem`) — Subtítulo de sección y descripciones de tarjeta (`.project-card__desc`)
- `1.25rem` (`20px`) — Títulos de tarjeta (`<h3>`)
- `clamp(1.875rem, 3.2vw, 2.75rem)` — Titular `<h2>`

### Cabecera de Sección (`.projects-header`, alineada a la izquierda)
- **Eyebrow (`<p class="projects-eyebrow">`):** `"PORTAFOLIO & CASOS DE ÉXITO"`
  - `font-size: var(--text-sm); font-weight: var(--font-semibold); letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent-cyan); margin: 0 0 var(--space-4);`
- **Titular (`<h2 id="proyectos-title" class="projects-title">`):** `"Resultados diseñados con estrategia y código"`
  - `font-size: clamp(1.875rem, 3.2vw, 2.75rem); line-height: 1.15; font-weight: var(--font-semibold); letter-spacing: -0.02em; color: var(--text-primary); margin: 0 0 var(--space-4);`
- **Subtítulo (`<p class="projects-subtitle">`):** `"Casos reales donde combinamos diseño centrado en el usuario e ingeniería robusta."`
  - `font-size: var(--text-base); font-weight: var(--font-regular); line-height: 1.6; color: var(--text-secondary); margin: 0 0 var(--space-12); max-width: 60ch;`

### Tarjeta de Proyecto (`<article class="project-card">`)
- **Contenedor de Tarjeta:**
  - `display: flex; flex-direction: column; height: 100%; background-color: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 20px; padding: var(--space-6); text-align: left; overflow: hidden; transition: border-color 300ms ease;`
  - Hover sutil de borde: `.project-card:hover { border-color: var(--border-strong); }`
- **Contenedor de Imagen Superior (`.project-card__media`):**
  - `position: relative; width: 100%; aspect-ratio: 16 / 10; border-radius: 12px; overflow: hidden; background-color: var(--bg-visual); flex-shrink: 0;`
  - Imagen interna (`.project-card__img`):
    ```css
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 300ms ease;
    ```
  - Interacción `:hover` (Escenario 4):
    ```css
    .project-card:hover .project-card__img {
      transform: scale(1.03);
    }
    ```
  - Respeto a `prefers-reduced-motion: reduce`: desactiva o suaviza `transform` en hover si el usuario prefiere movimiento reducido.
- **Cuerpo de Tarjeta (`.project-card__body`):**
  - `display: flex; flex-direction: column; flex: 1; padding-top: var(--space-6);`
  - **Categoría (`.project-card__category`):** `font-size: 0.75rem; font-weight: var(--font-semibold); letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-magenta); margin: 0 0 var(--space-2);`
  - **Título (`<h3 class="project-card__title">`):** `font-size: 1.25rem; font-weight: var(--font-semibold); line-height: 1.3; color: var(--text-primary); margin: 0 0 var(--space-2);`
  - **Descripción (`<p class="project-card__desc">`):** `font-size: var(--text-base); font-weight: var(--font-regular); line-height: 1.55; color: var(--text-secondary); margin: 0;`

### Contenido de las 3 Tarjetas (Copywriting Contract)
1. **Tarjeta 1:**
   - **Visual:** `src/assets/project-saas.webp` (capas 3D apiladas) — `alt="Visual 3D de capas apiladas representando la arquitectura de la Plataforma SaaS B2B"`
   - **Categoría:** `"SOFTWARE A MEDIDA · SAAS"`
   - **Título:** `"Plataforma SaaS B2B"`
   - **Descripción:** `"Rediseñamos flujos operativos críticos y paneles en tiempo real, reduciendo 40% los tiempos de gestión y mejorando la retención de equipos."`
2. **Tarjeta 2:**
   - **Visual:** `src/assets/project-ecommerce.webp` (cápsula luminosa 3D) — `alt="Visual 3D de cápsula luminosa representando la arquitectura de Comercio digital"`
   - **Categoría:** `"DESARROLLO WEB · E-COMMERCE"`
   - **Título:** `"Comercio digital"`
   - **Descripción:** `"Optimizamos el catálogo, checkout en un paso y rendimiento web, logrando +32% en tasa de conversión y cargas por debajo de 1.2 segundos."`
3. **Tarjeta 3:**
   - **Visual:** `src/assets/project-mobile.webp` (capas 3D apiladas) — `alt="Visual 3D de capas apiladas representando la interfaz de la Aplicación de servicios"`
   - **Categoría:** `"APP MÓVIL · UX/UI"`
   - **Título:** `"Aplicación de servicios"`
   - **Descripción:** `"Diseñamos una experiencia móvil fluida para descubrir, solicitar y dar seguimiento a servicios en tiempo real con 98% de satisfacción."`

---

## 5. Accessibility & Verification Checklist

- `<section id="proyectos" class="section" aria-labelledby="proyectos-title">` con `<h2 id="proyectos-title">`.
- Cada tarjeta usa `<article class="project-card">` con `<h3>` jerárquico (no salta niveles de encabezado).
- Tarjetas puramente informativas (sin enlaces o botones ocultos ni roles interactivos falsos).
- Todas las imágenes tienen `loading="lazy"`, `decoding="async"`, dimensiones `width`/`height` coherentes con `16:10` y atributo `alt` descriptivo para accesibilidad y SEO.
- Verificación Playwright en `375x812`, `768x1024`, `1024x768` y `1440x900` cubriendo los 4 escenarios Gherkin (grid 3x1 `repeat(3, 1fr)`, `16:10` aspect ratio, `1fr` con `gap: 24px` en tablet/móvil, caso de borde de altura compartida con texto largo, y `:hover` `scale(1.03)` con `overflow: hidden`).
