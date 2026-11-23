---
phase: 4
name: Metodología de Trabajo y Stack Tecnológico (HU-EKOLabs-03)
status: approved
reviewed_at: 2026-11-23T20:25:00Z
design_system: none
created: 2026-11-23
reference_visual: media_1795465412994_ca0add3d.jpg
---

# UI-SPEC: Phase 4 — Metodología de Trabajo y Stack Tecnológico (`#proceso`)

## 1. Design System & Stack

- **Tool:** `none` (HTML5 semántico, CSS Grid/Flexbox nativo, CSS Custom Properties existentes en `src/styles/main.css`)
- **External Dependencies:** Ninguna. Cero librerías de carrusel externas, cero fuentes externas, cero dependencias JS adicionales.
- **Files Covered:**
  - `src/index.html` (reemplazo del placeholder `#proceso` por la estructura de 2 columnas + franja de stack tecnológico)
  - `src/styles/main.css` (estilos de `.process-layout`, `.process-intro`, `.process-list`, `.process-step`, `.tech-strip`, `.tech-list`, `.tech-pill` y media queries)
  - `test/hu-ekolabs-03.spec.js` (suite E2E Playwright para los 4 escenarios Gherkin y contraste WCAG AA)

---

## 2. Layout & Breakpoint Contract

- **Container:** `.container` (`max-width: 1200px`, centrado con `margin-inline: auto`, padding lateral `--space-4` en móvil y `--space-6` en tablet/escritorio).
- **Section Spacing:** Hereda `.section` de `src/styles/main.css` (`--space-8` / `32px` vertical en `< 1024px`; `--space-16` / `64px` vertical en `>= 1024px`).
- **Spacing Scale:** Todas las medidas usan la escala de 8 puntos definida en `:root` (`--space-1: 4px`, `--space-2: 8px`, `--space-4: 16px`, `--space-6: 24px`, `--space-8: 32px`, `--space-12: 48px`, `--space-16: 64px`).
  - *Excepción bloqueada por contrato Gherkin (Escenario 3):* `.tech-list` en móvil (`<= 640px`) utiliza `gap: 10px` según requisito explícito de `HU-EKOLabs-03`.

### Breakpoints de la Sección `#proceso`

1. **Móvil (`<= 640px`, verificado en `360x800`):**
   - `.process-layout`: `display: grid; grid-template-columns: 1fr; gap: var(--space-8);` (`32px`).
   - `.process-intro`: `position: static;` (apilado arriba).
   - `.tech-list`: `display: flex; flex-wrap: wrap; justify-content: center; gap: 10px;` *(excepción explícita del Escenario 3 Gherkin)* — múltiples filas centradas, área táctil legible (`min-height: 40px; padding: var(--space-2) var(--space-4);`), cero scroll horizontal (`scrollWidth <= innerWidth`).

2. **Tablet (`641px` – `1023px`, verificado en `768x1024`):**
   - `.process-layout`: `display: grid; grid-template-columns: 1fr; gap: var(--space-8);`
   - `.tech-list`: `display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-4);` (`16px`).

3. **Escritorio (`>= 1024px`, verificado en `1024x768`, `1280x800` y `1440x900`):**
   - `.process-layout`:
     ```css
     display: grid;
     grid-template-columns: 40fr 60fr; /* 40% izquierda / 60% derecha */
     gap: var(--space-12); /* 48px */
     align-items: start;
     ```
   - `.process-intro` (Columna Izquierda, 40%):
     ```css
     position: sticky;
     top: calc(var(--navbar-height-desktop) + var(--space-8)); /* 104px */
     align-self: start;
     ```
   - `.tech-list` (Franja Inferior):
     - En `>= 1024px`: `display: flex; flex-wrap: nowrap; justify-content: center; align-items: center; gap: var(--space-2);` (`8px`).
     - `.tech-pill` en `>= 1024px`: `padding: var(--space-2) var(--space-4); font-size: var(--text-sm); white-space: nowrap;` para que las 9 píldoras quepan holgadamente en una sola fila horizontal centrada desde `1024px` sin desbordar ni saltar de línea.

---

## 3. Color & Contrast Contract (WCAG AA >= 4.5:1)

Tokens heredados de `:root` en `src/styles/main.css`:

| Elemento | Token / Valor | Fondo | Contraste Estimado | Cumplimiento |
|---|---|---|---|---|
| Fondo sección `#proceso` | `--bg-canvas` (`#0B0B14`) | — | — | Base |
| Eyebrow `"NUESTRO PROCESO"` | `--accent-cyan` (`#22D3EE`) | `#0B0B14` | ~10.8:1 | WCAG AAA |
| Titular `<h2>` | `--text-primary` (`#F8FAFC`) | `#0B0B14` | ~17.5:1 | WCAG AAA |
| Párrafo introductorio | `--text-secondary` (`#94A3B8`) | `#0B0B14` | ~7.5:1 | WCAG AAA (`>= 4.5:1`) |
| Numerales `"01"`–`"04"` | `--accent-cyan` (`#22D3EE`) | `#0B0B14` | ~10.8:1 | WCAG AAA |
| Títulos de fase (`<h3>`) | `--text-primary` (`#F8FAFC`) | `#0B0B14` | ~17.5:1 | WCAG AAA |
| Descripciones de fase (`<p>`) | `--text-secondary` (`#94A3B8`) | `#0B0B14` | ~7.5:1 | WCAG AAA (`>= 4.5:1`) |
| Líneas divisoras de pasos y franja | `--border-subtle` (`rgba(255, 255, 255, 0.08)`) | `#0B0B14` | — | Decorativo |
| Etiqueta `"TECNOLOGÍAS CON LAS QUE CONSTRUIMOS"` | `--text-secondary` (`#94A3B8`) | `#0B0B14` | ~7.5:1 | WCAG AAA |
| Píldoras `.tech-pill` | Fondo `--bg-surface` (`#131222`), borde `--border-subtle`, texto `--text-primary` (`#F8FAFC`) | `#131222` | ~16.2:1 | WCAG AAA |

---

## 4. Typography & Component Anatomy

Escala tipográfica restringida a **4 tamaños** y **2 pesos** (`--font-regular: 400`, `--font-semibold: 600`) coherentes con `src/styles/main.css`:
- `var(--text-sm)` (`0.875rem`) — Eyebrows, numerales `"01"`–`"04"`, píldoras `.tech-pill`
- `var(--text-base)` (`1rem`) — Párrafo introductorio, descripciones de fase, flecha `↗`
- `1.25rem` (`20px`) — Títulos de fase `<h3>`
- `clamp(1.875rem, 3.2vw, 2.75rem)` — Titular `<h2>`

### Columna Izquierda (`.process-intro`)
- **Eyebrow:** `"NUESTRO PROCESO"` — `font-size: var(--text-sm); font-weight: var(--font-semibold); letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent-cyan); margin: 0 0 var(--space-4);`
- **Titular (`<h2 class="process-intro__title">`):** `"De la idea al lanzamiento, sin improvisaciones."` — `font-size: clamp(1.875rem, 3.2vw, 2.75rem); line-height: 1.15; font-weight: var(--font-semibold); letter-spacing: -0.02em; color: var(--text-primary); margin: 0 0 var(--space-4);`
- **Descripción (`.process-intro__desc`):** `"Un marco de trabajo ágil y transparente diseñado para minimizar riesgos, validar rápido y entregar software listo para escalar."` — `font-size: var(--text-base); font-weight: var(--font-regular); line-height: 1.6; color: var(--text-secondary); margin: 0; max-width: 42ch;`

### Columna Derecha (`<ol class="process-list">`)
- Lista ordenada semántica (`list-style: none; margin: 0; padding: 0;`).
- Cada `<li class="process-step">` usa layout grid interno:
  - `display: grid; grid-template-columns: auto 1fr auto; gap: var(--space-4) var(--space-6); align-items: start; padding: var(--space-6) 0; border-top: 1px solid var(--border-subtle);`
  - Último elemento con `border-bottom: 1px solid var(--border-subtle);`
  - Columna 1 (`<span class="process-step__num">`): `"01"`..`"04"`, `font-variant-numeric: tabular-nums; font-size: var(--text-sm); font-weight: var(--font-semibold); color: var(--accent-cyan); padding-top: var(--space-1);`
  - Columna 2 (`.process-step__body`):
    - `<h3 class="process-step__title">`: `font-size: 1.25rem; font-weight: var(--font-semibold); line-height: 1.3; color: var(--text-primary); margin: 0 0 var(--space-2);`
    - `<p class="process-step__desc">`: `font-size: var(--text-base); font-weight: var(--font-regular); line-height: 1.55; color: var(--text-secondary); margin: 0;`
  - Columna 3 (`<span class="process-step__arrow" aria-hidden="true">↗</span>`): indicador sutil alineado a la derecha (`color: var(--text-secondary); font-size: var(--text-base); font-weight: var(--font-regular);`).
- **4 Fases (Copywriting Contract):**
  1. `01` — `Descubrimiento & Estrategia`: `"Analizamos tus objetivos de negocio, usuarios y requerimientos técnicos para definir un alcance claro, prioridades y hoja de ruta sin ambigüedades."`
  2. `02` — `Prototipado UX/UI & Validación`: `"Diseñamos flujos y prototipos visuales interactivos para validar la experiencia de usuario y las decisiones clave antes de escribir una línea de código."`
  3. `03` — `Desarrollo & Arquitectura`: `"Construimos con código limpio, arquitectura escalable, pruebas automatizadas e integraciones seguras bajo entregas iterativas y medibles."`
  4. `04` — `Lanzamiento & Evolución`: `"Desplegamos a producción con monitoreo continuo, métricas de rendimiento y soporte evolutivo para acompañar el crecimiento del producto."`

### Franja Inferior (`.tech-strip`)
- Separación superior: `margin-top: var(--space-16); padding-block: var(--space-8); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);`
- Etiqueta (`<p class="tech-strip__label">`): `"TECNOLOGÍAS CON LAS QUE CONSTRUIMOS"` — centrada (`text-align: center;`), `font-size: var(--text-sm); font-weight: var(--font-semibold); letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-secondary); margin: 0 0 var(--space-6);`
- Lista (`<ul class="tech-list">`): `list-style: none; margin: 0; padding: 0;`
- 9 píldoras (`<li class="tech-pill">`), cada una con ícono SVG inline (`width="16" height="16" aria-hidden="true"`) + `<span>Nombre</span>`:
  1. `Figma`
  2. `React`
  3. `Next.js`
  4. `Node.js`
  5. `TypeScript`
  6. `Flutter`
  7. `Python`
  8. `AWS`
  9. `OpenAI`
- Estilo de `.tech-pill`:
  - `display: inline-flex; align-items: center; gap: var(--space-2); background-color: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 9999px; color: var(--text-primary); font-size: var(--text-sm); font-weight: var(--font-regular); transition: border-color 0.2s ease, transform 0.2s ease;`
  - Hover sutil: `border-color: var(--border-strong);`

---

## 5. Accessibility & Verification Checklist

- `<section id="proceso" aria-labelledby="proceso-title">` con `<h2 id="proceso-title">`.
- `<ol>` semántico para las 4 fases numeradas; `<ul>` semántico para las 9 tecnologías.
- Íconos SVG y flechas decorativas `↗` marcados con `aria-hidden="true"`.
- Sin dependencias externas ni librerías de carrusel.
- Verificación Playwright en `360x800`, `640x800`, `768x1024`, `1024x768` y `1440x900` cubriendo los 4 escenarios Gherkin y contraste WCAG AA (`>= 4.5:1`).
