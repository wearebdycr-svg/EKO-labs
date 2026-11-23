---
phase: 7
name: Cierre de Marca (Callout Final) y Footer Institucional (HU-EKOLabs-06)
status: approved
reviewed_at: 2026-11-23T17:15:00Z
design_system: none
created: 2026-11-23
reference_visual: media_1795472053043_0d5ddaf9.png
---

# UI-SPEC: Phase 7 — Cierre de Marca (Callout Final) y Footer Institucional

## 1. Design System & Stack

- **Tool:** `none` (HTML5 semántico, CSS Grid/Flexbox nativo, CSS Custom Properties existentes en `src/styles/main.css`, Vanilla JS)
- **External Dependencies:** Ninguna.
- **Files Covered:**
  - `src/index.html` (sección Pre-Footer `#cierre` al final de `<main>` y reemplazo de `<footer class="site-footer">` con la barra institucional de 3 áreas y `<nav aria-label="Navegación secundaria">`)
  - `src/styles/main.css` (estilos de `.closing-callout`, `.closing-callout__eyebrow`, `.closing-callout__title`, `.closing-callout__subtitle`, `.site-footer`, `.footer-bar`, `.footer-nav`, `.footer-nav__list`, `.footer-nav__link`, `.footer-cta`, `.footer-copy` y sus media queries para `360px`, `768px` y `>= 1024px`)
  - `src/scripts/main.js` (manejador de clic en el botón `"Iniciar proyecto ↗"` del Footer para desplazamiento suave hacia `#contacto` + `focus({ preventScroll: true })` en `#contact-name`)
  - `test/hu-ekolabs-06.spec.js` (suite E2E Playwright para los 4 escenarios Gherkin en `360x800`, `768x1024` y `1440x900`)

---

## 2. Layout & Breakpoint Contract

- **Container:** `.container` (`max-width: 1200px`, centrado con `margin-inline: auto`, padding lateral `--space-4` en móvil y `--space-6` en tablet/escritorio).
- **Spacing Scale:** Escala de 8 puntos de `:root` (`--space-2: 8px`, `--space-4: 16px`, `--space-6: 24px`, `--space-8: 32px`, `--space-12: 48px`, `--space-16: 64px`).

### Bloque 1: Franja Pre-Footer (`.closing-callout`)
- Ubicación: Último `<section>` dentro de `<main>` (después de `#contacto`), con `padding-block: var(--space-12)` en móvil y `var(--space-16)` en escritorio.
- Alineación: Izquierda en todos los viewports (`text-align: left`).
- Línea divisoria horizontal: El `<footer class="site-footer">` inmediatamente posterior aplica `border-top: 1px solid var(--border-subtle)` a todo lo ancho, separando visualmente el Pre-Footer de la barra del Footer (como se observa en la referencia visual).

### Bloque 2: Barra del Footer (`<footer class="site-footer">` / `.footer-bar`)

1. **Móvil (`< 768px`, verificado en `360x800`):**
   - `.footer-bar`:
     ```css
     display: flex;
     flex-direction: column;
     align-items: center;
     text-align: center;
     gap: var(--space-6); /* 24px >= 16px mínimo requerido */
     ```
   - `.footer-nav`: `display: flex; flex-direction: column; align-items: center; gap: var(--space-4);` (`16px`).
   - `.footer-nav__list`: `display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-4);` (`16px`), con área táctil cómoda (`min-height: 44px` en enlaces o padding adecuado).
   - `.footer-cta`: Botón `.btn.btn--magenta` centrado debajo de los enlaces.
   - `.footer-copy`: Centrado al final.
   - Cero desbordamiento horizontal (`scrollWidth <= innerWidth`).

2. **Tablet (`768px` – `1023px`, verificado en `768x1024`):**
   - `.footer-bar`: Apilado centrado con `gap: var(--space-6)` o distribución limpia sin compresión ni saltos incómodos.
   - `.footer-nav`: Enlaces en fila horizontal centrados (`flex-direction: row; flex-wrap: wrap; justify-content: center; gap: var(--space-6);`).

3. **Escritorio (`>= 1024px`, verificado en `1024x768` y `1440x900`):**
   - `.footer-bar` distribuida horizontalmente en **3 áreas**:
     ```css
     display: flex;
     flex-direction: row;
     align-items: center;
     justify-content: space-between;
     gap: var(--space-6);
     text-align: left;
     ```
   - **Área Izquierda:** Logotipo `.brand` (`EKO Labs` con emblema SVG usando `id="footerBrandGrad"` único).
   - **Área Centro:** `<nav aria-label="Navegación secundaria" class="footer-nav">` con los 5 enlaces horizontales + botón magenta `"Iniciar proyecto ↗"` (`btn btn--magenta footer-cta`), alineados en una sola línea (`gap: var(--space-6)`).
   - **Área Derecha:** `<p class="footer-copy">© 2026 EKO Labs. Todos los derechos reservados.</p>` con `white-space: nowrap` en escritorio si el espacio lo permite y alineado a la derecha.

---

## 3. Color & Contrast Contract (WCAG AA >= 4.5:1)

Tokens heredados de `:root` en `src/styles/main.css`:

| Elemento | Color / Token | Fondo | Contraste esperado |
| --- | --- | --- | --- |
| Eyebrow `"¿LISTO PARA EMPEZAR?"` | `var(--accent-cyan)` (`#22D3EE`) | `#0B0B14` | `~10.9:1` (AAA) |
| Titular H2 Pre-Footer | `var(--text-primary)` (`#F8FAFC`) | `#0B0B14` | `~18.5:1` (AAA) |
| Subtítulo Pre-Footer | `var(--text-secondary)` (`#94A3B8`) | `#0B0B14` | `~7.5:1` (AAA) |
| Línea divisoria horizontal | `var(--border-subtle)` (`rgba(255, 255, 255, 0.08)`) | `#0B0B14` | Separador sutil |
| Enlaces `.footer-nav__link` | `var(--text-secondary)` (`#94A3B8`) / hover `var(--text-primary)` (`#F8FAFC`) | `#0B0B14` | `>= 7.5:1` |
| Botón CTA `.btn--magenta` | Texto `#0B0B14` sobre fondo `#D946EF` | `#D946EF` | `>= 5.8:1` (AA+) |
| Copyright `.footer-copy` | `var(--text-secondary)` (`#94A3B8`) | `#0B0B14` | `~7.5:1` (AAA) |

---

## 4. Typography & Fluid Scaling Contract

- **Eyebrow Pre-Footer (`.closing-callout__eyebrow`):**
  - `font-size: 0.75rem;` (`12px`), `font-weight: 600`, `letter-spacing: 0.12em`, `text-transform: uppercase`, `color: var(--accent-cyan)`.
- **Titular H2 Pre-Footer (`.closing-callout__title`):**
  - **Obligatorio por especificación:** `font-size: clamp(1.75rem, 4vw, 3rem);` (`28px` en `360px` hasta `48px` en escritorio).
  - `font-weight: 700` (o `var(--font-semibold)` / `700` para jerarquía visual de cierre), `line-height: 1.15`, `letter-spacing: -0.02em`, `color: var(--text-primary)`.
  - Sin `word-break: break-all` ni cortes incómodos; `overflow-wrap: break-word` seguro y ancho fluido dentro de `.container`.
- **Subtítulo Pre-Footer (`.closing-callout__subtitle`):**
  - `font-size: var(--text-base)` (`1rem`), `line-height: 1.6`, `color: var(--text-secondary)`, `max-width: 60ch`.
- **Enlaces y Copyright del Footer:**
  - `font-size: var(--text-sm)` (`0.875rem`), `line-height: 1.5`.

---

## 5. Copywriting & Semantic HTML Contract (Exact Text)

- **Pre-Footer:**
  - Eyebrow: `¿LISTO PARA EMPEZAR?`
  - `<h2>`: `Let's build something that moves you forward.`
  - Subtítulo `<p>`: `Transformemos tu visión en un producto digital escalable y de alto rendimiento.`
- **Footer (`<footer>`):**
  - Marca (izquierda): `EKO Labs` (enlace `href="#top"` o `#hero` con `aria-label="EKO Labs - Ir al inicio"`).
  - Navegación (`<nav aria-label="Navegación secundaria">`):
    - `Servicios` (`#servicios`)
    - `Proyectos` (`#proyectos`)
    - `Proceso` (`#proceso`)
    - `Nosotros` (`#nosotros`)
    - `FAQ` (`#faq`)
    - CTA magenta: `Iniciar proyecto ↗` (`href="#contacto"`, clase `btn btn--magenta footer-cta`).
  - Copyright (derecha): `© 2026 EKO Labs. Todos los derechos reservados.`

---

## 6. Interaction & Accessibility Contract

- **Focus visible:** Todos los enlaces del Footer y el botón `"Iniciar proyecto ↗"` heredan `:focus-visible` con `outline: 2px solid var(--accent-cyan); outline-offset: 2px;`.
- **Acción de `"Iniciar proyecto ↗"` en Footer:**
  - Al hacer clic en `.footer-cta` (`href="#contacto"`):
    1. Se previene el salto instantáneo por defecto si JS está activo para coordinar la animación suave.
    2. Se invoca `contactSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" })`.
    3. Se invoca `nameInput.focus({ preventScroll: true })` sobre `#contact-name`, asegurando que el foco activo pase al primer input `"Nombre"` sin interrumpir el desplazamiento suave.
    4. Se actualiza la URL con `history.replaceState(null, "", "#contacto")` (opcional/limpio para consistencia con anclas).
