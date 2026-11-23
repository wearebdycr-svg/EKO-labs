---
phase: 1
name: Estructura Base, Design Tokens y Navegación Global + Hero (HU-EKOLabs-01)
status: approved
design_system: none
created: 2026-11-23
---

# UI-SPEC: Phase 1 — EKO Labs Landing Page (HU-EKOLabs-01)

## 1. Design System & Stack

- **Tool:** `none` (Semantic HTML5, CSS Grid/Flexbox with CSS Custom Properties, Vanilla JavaScript)
- **External Dependencies:** None. Zero external font requests, zero CSS frameworks, zero JS libraries for smooth scroll or mobile navigation.
- **Files Covered:**
  - `src/index.html`
  - `src/styles/main.css`
  - `src/scripts/main.js`
  - `src/assets/hero-3d.svg`

---

## 2. Spacing Scale (8-Point Grid)

All layout spacing uses multiples of `4px` via CSS custom properties in `:root`:

| Token | Value | Usage |
|---|---|---|
| `--space-1` | `4px` | Micro gaps, eyebrow inner spacing |
| `--space-2` | `8px` | Inline icon-text gaps, form label-to-input gap, tight element spacing |
| `--space-4` | `16px` | Mobile container horizontal padding, CTA button group gap, button vertical padding |
| `--space-6` | `24px` | Desktop/tablet container padding, card internal padding, section grid gaps |
| `--space-8` | `32px` | Hero copy stack vertical spacing, mobile section padding |
| `--space-12` | `48px` | Hero 2-column desktop gap, desktop section vertical padding |
| `--space-16` | `64px` | Major section separation |

**Exceptions:**
- `44px` minimum touch target (`min-width: 44px; min-height: 44px`) on the mobile hamburger toggle button and mobile navigation links.
- Navbar height: `64px` on mobile (`< 1024px`), `72px` on desktop (`>= 1024px`).
- Container max-width: `1200px` centered (`margin-inline: auto`).

---

## 3. Typography

- **Font Family:** `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` (zero external network requests).
- **Font Weights (strictly 2):**
  - `--font-regular`: `400` (body copy, hero subtitle, navbar links, secondary labels, `"Labs"` in brand wordmark)
  - `--font-semibold`: `600` (headings `h1`/`h2`/`h3`, eyebrow badge, primary/secondary CTA buttons, `"EKO"` in brand wordmark)

| Token | Size | Line-Height | Weight | Usage |
|---|---|---|---|---|
| `--text-sm` | `14px` (`0.875rem`) | `1.2` (eyebrow) / `1.4` (labels) | `600` / `400` | Hero eyebrow (`uppercase`, `letter-spacing: 0.08em`), navbar links, form labels, helper text |
| `--text-base` | `16px` (`1rem`) | `1.5` | `400` / `600` | Body copy, hero subtitle, CTA buttons, form inputs |
| `--text-lg` | `24px` (`1.5rem`) | `1.2` | `600` | Brand wordmark (`EKO Labs`), section `<h2>` headings, pillar card `<h3>` titles |
| `--text-hero` | `48px` (`3rem`) desktop / `32px` (`2rem`) mobile (`clamp(2rem, 4vw, 3rem)`) | `1.15` | `600` | Hero `<h1>` headline |

---

## 4. Color Contract (60 / 30 / 10 Split)

| Role | Token | Hex / Value | Usage |
|---|---|---|---|
| **60% Dominant Canvas** | `--bg-canvas` | `#0B0B14` | `html` / `body` background, dark button label text on cyan/magenta CTAs |
| **30% Elevated Surface** | `--bg-surface` | `#131222` | Global navbar (`rgba(19, 18, 34, 0.88)` + `backdrop-filter: blur(12px)`), service pillar cards, mobile nav drawer, contact form card |
| **30% Deep Container** | `--bg-visual` | `#06060D` | Hero 3D visual container, secondary CTA background, form input backgrounds |
| **Subtle Border** | `--border-subtle` | `rgba(255, 255, 255, 0.08)` | `1px solid` border on Hero 3D visual container, navbar bottom divider, service cards, form inputs |
| **Text Primary** | `--text-primary` | `#F8FAFC` | `<h1>`, `<h2>`, `<h3>`, `"EKO"` in brand wordmark, secondary CTA text |
| **Text Secondary** | `--text-secondary` | `#94A3B8` | Hero subtitle, navbar links, pillar descriptions, `"Labs"` in brand wordmark |
| **10% Primary Accent (Cyan)** | `--accent-cyan` | `#22D3EE` | **Reserved exclusively for:** (1) Primary Hero CTA `"Cotizar proyecto →"` background, (2) Hero eyebrow badge text & border (`rgba(34, 211, 238, 0.25)`), (3) `:focus-visible` ring (`2px solid #22D3EE`), (4) Brand emblem cyan gradient stop |
| **10% Secondary Accent (Magenta)** | `--accent-magenta` | `#D946EF` | **Reserved exclusively for:** (1) Navbar CTA `"Iniciar proyecto ↗"` background, (2) Brand emblem magenta gradient stop, (3) Ambient radial glow in 3D visual fallback |
| **Semantic Error** | `--color-error` | `#F43F5E` | Inline contact form validation error message and invalid input border |
| **Semantic Success** | `--color-success` | `#10B981` | Contact form submission confirmation banner |

---

## 5. Layout & Responsive Contract

### Viewports & Breakpoints
- **Mobile (`360x800`):**
  - `overflow-x: hidden` on `html, body`; `scrollWidth <= innerWidth`.
  - Navbar collapses central links into an accessible hamburger button (`>= 44x44px`).
  - Hero stacks in **1 column** (left copy column first, right 3D visual container below).
- **Tablet (`768x1024`):**
  - Responsive 1-column stacked Hero (with `max-width: 720px` content alignment) and 2-column `#servicios` grid (`repeat(2, minmax(0, 1fr))`).
  - Zero horizontal overflow.
- **Desktop (`>= 1024px`, verified at `1440x900`):**
  - Full horizontal Navbar: Brand emblem + wordmark on left, 5 anchor links centered, `"Iniciar proyecto ↗"` magenta CTA on right.
  - Hero in **2 columns** (`grid-template-columns: 1.15fr 0.85fr`, `gap: 48px`, `align-items: center`).
  - Both Navbar and full Hero (eyebrow, `<h1>`, subtitle, both CTAs, and 3D visual container) fit **above the fold** within `1440x900` without requiring vertical scroll.

### Hero Visual Container & 3000ms Resilience (REQ-05)
- Container `.hero-visual`: `background-color: #06060D`, `border: 1px solid rgba(255, 255, 255, 0.08)`, `border-radius: 24px`, `min-height: 320px`, `overflow: hidden`, `position: relative`.
- Primary asset: `<img id="hero-3d-img" src="./assets/hero-3d.svg" alt="Render 3D abstracto luminoso de ecosistema digital EKO Labs" />` displaying a luminous cyan/blue/violet 3D glass torus/ring.
- Fallback behavior (`src/scripts/main.js`):
  - Listen for `error` on `#hero-3d-img` and run a `3000ms` `setTimeout` guard.
  - If `error` fires OR `!img.complete || img.naturalWidth === 0` at `3000ms`, add `.hero-visual--fallback` to `.hero-visual`, hide `#hero-3d-img`, and render the dark radial gradient fallback (`radial-gradient(circle at 50% 45%, rgba(34, 211, 238, 0.18), rgba(217, 70, 239, 0.14) 40%, #06060D 75%)`).
  - Container preserves `min-height: 320px` and causes zero layout shift to the left column.

### Below-the-Fold Anchor Sections
All anchor target sections include `scroll-margin-top: 88px` so sticky navbar never obscures section headings:
1. `#servicios`: 4 commercial pillars grid (`Desarrollo Web Estratégico`, `Aplicaciones Móviles`, `Software a Medida y Arquitectura`, `Consultoría UX/UI e Innovación`).
2. `#proyectos`: Lightweight anchor section (placeholder showcase summary).
3. `#proceso`: Lightweight anchor section (workflow steps summary).
4. `#nosotros`: Lightweight anchor section (studio overview).
5. `#faq`: Lightweight anchor section (key questions).
6. `#contacto`: Visible contact form section (`Nombre`, `Correo electrónico`, `Tipo de proyecto`, `Mensaje`, submit button `"Enviar solicitud →"`) serving as the scroll target for `"Cotizar proyecto →"` and `"Iniciar proyecto ↗"`.

---

## 6. Copywriting Contract (Exact Spanish Strings)

| Element | Exact Copy | Target / Behavior |
|---|---|---|
| Navbar Brand | `EKO Labs` | `<a href="#hero">` (`EKO` weight 600, `Labs` weight 400) + circular cyan-to-magenta emblem |
| Navbar Link 1 | `Servicios` | `#servicios` |
| Navbar Link 2 | `Proyectos` | `#proyectos` |
| Navbar Link 3 | `Proceso` | `#proceso` |
| Navbar Link 4 | `Nosotros` | `#nosotros` |
| Navbar Link 5 | `FAQ` | `#faq` |
| Navbar CTA | `Iniciar proyecto ↗` | `#contacto` (magenta `#D946EF`, text `#0B0B14`) |
| Hero Eyebrow | `ESTUDIO DE DESARROLLO E INNOVACIÓN DIGITAL` | Cyan `#22D3EE`, `14px`, uppercase |
| Hero `<h1>` | `Estudio de desarrollo e innovación digital` | `#F8FAFC`, `clamp(2rem, 4vw, 3rem)` |
| Hero Subtitle | `Aceleramos el crecimiento de tu negocio construyendo su ecosistema digital. Desde plataformas web de alto rendimiento hasta aplicaciones móviles y software a medida.` | `#94A3B8`, `16px`, line-height `1.5` |
| Hero Primary CTA | `Cotizar proyecto →` | `#contacto` (cyan `#22D3EE`, text `#0B0B14`) |
| Hero Secondary CTA | `Explorar soluciones ⌄` | `#servicios` (dark `#06060D`, border `1px solid rgba(255, 255, 255, 0.16)`, text `#F8FAFC`) |
| Contact Submit CTA | `Enviar solicitud →` | Validates form inline and shows confirmation |
| Form Error State | `Por favor completa los campos requeridos (nombre y correo válido) para continuar.` | Inline `#F43F5E` message above/below submit |
| Form Success State | `¡Solicitud recibida! Nuestro equipo te contactará en menos de 24 horas.` | Inline `#10B981` confirmation message |
| Destructive Actions | None in Phase 1 | N/A |

---

## 7. Interaction & Accessibility Contract

- **Smooth Scroll:** Native CSS `scroll-behavior: smooth` on `html`, respecting `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }`.
- **Mobile Menu Toggle:**
  - Button `#nav-toggle` with `aria-expanded="false"`, `aria-controls="nav-menu"`, `aria-label="Abrir menú de navegación"`.
  - Toggling updates `aria-expanded` to `"true"`/`"false"` and updates `aria-label`.
  - Closes automatically on `Escape` key press (returning focus to `#nav-toggle`) or when any link inside `#nav-menu` is clicked.
- **Focus Visibility:** All interactive elements (`a`, `button`, `input`, `select`, `textarea`) expose `:focus-visible` with `outline: 2px solid #22D3EE; outline-offset: 2px;`.
