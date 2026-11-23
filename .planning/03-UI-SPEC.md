---
phase: 3
name: Bento Grid de Pilares Comerciales — Ecosistema Digital (HU-EKOLabs-02)
status: approved
design_system: none
created: 2026-11-23
reference_visual: media_1795463206935_c9636729.jpg
---

# UI-SPEC: Phase 3 — Bento Grid de Pilares Comerciales (`#servicios`)

## 1. Design System & Stack

- **Tool:** `none` (Semantic HTML5, Native CSS Grid with `grid-template-areas`, CSS Custom Properties from Phase 1, Vanilla JavaScript)
- **External Dependencies:** None. Zero external font requests, zero CSS/JS libraries.
- **Files Covered:**
  - `src/index.html` (actualización de `#servicios` y `#contact-type` en `#contacto`)
  - `src/styles/main.css` (estilos del Bento Grid, tarjetas, etiquetas, botón circular `↗`, breakpoints `360px` / `768px` / `1200px+`)
  - `src/scripts/main.js` (delegación de clic en botones `↗` para scroll suave a `#contacto` y preselección en `#contact-type`)
  - `src/assets/mockup-web.webp`
  - `src/assets/mockup-mobile.webp`
  - `src/assets/mockup-ux-layers.webp`

---

## 2. Spacing & Grid Contract (`grid-template-areas`)

- **Container:** `.container` (`max-width: 1200px`, centrado con `margin-inline: auto`, padding lateral `--space-4` en móvil y `--space-6` en tablet/escritorio).
- **Grid Gap:** `gap: 20px` uniforme en todos los breakpoints (requisito explícito de `HU-EKOLabs-02`).
- **Card Padding:** `24px` (`--space-6`) en móvil/tablet; `28px` en escritorio (`>= 1200px`).
- **Border Radius:** `20px` en tarjetas `.bento-card`; `12px` en contenedores de mockup internos; `9999px` en etiquetas `.bento-tag` y botón circular `.bento-card__cta`.

### Breakpoints con CSS Grid Nativo (`grid-template-areas`)

1. **Móvil (`< 768px`, verificado en `360px`):**
   ```css
   grid-template-columns: 1fr;
   grid-template-areas:
     "card1"
     "card2"
     "card3"
     "card4"
     "card5";
   gap: 20px;
   ```
   - Mantiene el orden numérico del `01` al `05`.
   - Mockups internos con `max-width: 100%; height: auto; object-fit: contain;` para evitar cualquier recorte u overflow horizontal.

2. **Tablet (`768px` – `1199px`, verificado en `768px`):**
   ```css
   grid-template-columns: repeat(2, minmax(0, 1fr));
   grid-template-areas:
     "card1 card1"
     "card2 card3"
     "card4 card5";
   gap: 20px;
   ```

3. **Escritorio (`>= 1200px`, verificado en `1280px` y `1440px`):**
   - Fila superior: **60% / 40%** (`12fr / 8fr`).
   - Fila inferior: **45% / 30% / 25%** (`9fr / 6fr / 5fr`).
   ```css
   grid-template-columns: 9fr 3fr 3fr 5fr;
   grid-template-areas:
     "card1 card1 card2 card2"
     "card3 card4 card4 card5";
   gap: 20px;
   ```
   - Verificación matemática exacta sobre `20` unidades fraccionarias:
     - `card1`: `9 + 3 = 12` → `12/20 = 60%`
     - `card2`: `3 + 5 = 8` → `8/20 = 40%`
     - `card3`: `9` → `9/20 = 45%`
     - `card4`: `3 + 3 = 6` → `6/20 = 30%`
     - `card5`: `5` → `5/20 = 25%`

---

## 3. Typography & Hierarchy (Reutilizando Tokens de Fase 1)

- **Eyebrow de sección:** `SOLUCIONES` — `0.75rem` (`12px`), `font-weight: 600`, `letter-spacing: 0.1em`, `text-transform: uppercase`, color `#22D3EE`.
- **Titular de sección (`<h2>`):** `"El ecosistema digital de tu empresa, bajo un mismo techo"` — `clamp(1.75rem, 3vw, 2.5rem)`, `font-weight: 600`, `line-height: 1.15`, color `#F8FAFC`.
- **Subtítulo de sección:** `"Diseñamos, desarrollamos y escalamos productos digitales de alto impacto enfocándonos en resultados medibles."` — `1rem` (`16px`), `font-weight: 400`, `line-height: 1.5`, color `#94A3B8`, `max-width: 68ch`.
- **Badge de tarjeta:** `0.75rem` (`12px`), `font-weight: 600`, `letter-spacing: 0.08em`, `text-transform: uppercase`, color `#94A3B8` (con acento cian/magenta sutil en icono/numeración).
- **Título de tarjeta (`<h3>`):** `1.375rem` – `1.5rem`, `font-weight: 600`, `line-height: 1.25`, color `#F8FAFC`.
- **Descripción de tarjeta:** `0.9375rem` (`15px`), `font-weight: 400`, `line-height: 1.55`, color `#94A3B8`.
- **Etiquetas (`.bento-tag`):** `0.75rem` (`12px`), `font-weight: 500`, color `#E2E8F0`.

---

## 4. Color, Surface & Interactive States

- **Superficie de Tarjeta (`.bento-card`):**
  - Base: `background: linear-gradient(165deg, rgba(19, 18, 34, 0.96) 0%, rgba(11, 11, 20, 0.98) 100%)`
  - Borde base: `border: 1px solid rgba(255, 255, 255, 0.08)`
  - Acentos ambientales sutiles (radiales internos no intrusivos):
    - Tarjetas `01`, `02`, `04`: resplandor sutil cian (`rgba(34, 211, 238, 0.06)`).
    - Tarjetas `03`, `05`: resplandor sutil magenta (`rgba(217, 70, 239, 0.06)`).
- **Estado Hover & Focus-Within (Escenario 4):**
  - `.bento-card:hover`, `.bento-card:focus-within`:
    - `border-color: rgba(34, 211, 238, 0.5);`
    - `box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(34, 211, 238, 0.15);`
- **Botón Circular `"↗"` (`.bento-card__cta`):**
  - Tamaño: `44px x 44px` (cumple touch target mínimo accesible), `border-radius: 9999px`, `display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;`
  - Base: `background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.12); color: #F8FAFC;`
  - `:hover`: `background: rgba(34, 211, 238, 0.12); border-color: rgba(34, 211, 238, 0.5); color: #22D3EE;`
  - `:focus-visible`: `outline: 2px solid #22D3EE; outline-offset: 2px; border-color: rgba(34, 211, 238, 0.5);`
  - Atributo obligatorio en cada botón: `aria-label="Cotizar <Nombre del Pilar>"` y `data-project="<Valor exacto en #contact-type>"`.

---

## 5. Copywriting & Visual Contract (5 Tarjetas)

| # | Área CSS | Badge | Título (`<h3>`) | Etiquetas | Mockup WebP (`loading="lazy"`) | `aria-label` del botón `↗` |
|---|---|---|---|---|---|---|
| 01 | `card1` | `01 · WEB & E-COMMERCE` | `Desarrollo Web Estratégico` | `Landing Pages`, `E-Commerce`, `Web Apps` | `src/assets/mockup-web.webp` (laptop + móvil) | `Cotizar Desarrollo Web Estratégico` |
| 02 | `card2` | `02 · APPS MÓVILES` | `Aplicaciones Móviles` | — | `src/assets/mockup-mobile.webp` (smartphone UI) | `Cotizar Aplicaciones Móviles` |
| 03 | `card3` | `03 · DISEÑO & PRODUCTO` | `Consultoría UX/UI e Innovación` | — | `src/assets/mockup-ux-layers.webp` (capas 3D apiladas) | `Cotizar Consultoría UX/UI e Innovación` |
| 04 | `card4` | `04 · INGENIERÍA` | `Software a Medida y Arquitectura` | `APIs`, `Dashboards`, `Cloud` | — | `Cotizar Software a Medida y Arquitectura` |
| 05 | `card5` | `05 · AUTOMATIZACIÓN` | `Soluciones con IA` | `Agentes IA`, `LLMs` | — | `Cotizar Soluciones con IA` |

---

## 6. Interacción `#servicios` → `#contacto` (Escenario 2)

- En `#contacto`, `<select id="contact-type" name="projectType">` contendrá las 5 opciones exactas:
  1. `Desarrollo Web Estratégico`
  2. `Aplicaciones Móviles`
  3. `Consultoría UX/UI e Innovación`
  4. `Software a Medida y Arquitectura`
  5. `Soluciones con IA`
- Al hacer clic en cualquier botón `.bento-card__cta`:
  1. Se lee `button.dataset.project`.
  2. Se asigna `contactTypeSelect.value = projectValue` y se dispara `change` si es necesario.
  3. Se ejecuta `scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })` hacia `#contacto` (o navegación ancla nativa).
  4. Se traslada el foco de accesibilidad a `#contact-type` (con `{ preventScroll: true }` después o tras el scroll) o se mantiene la sección `#contacto` claramente visible en el viewport.
