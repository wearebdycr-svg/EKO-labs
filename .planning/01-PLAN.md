---
phase: 01-estructura-base-hero
plan: 01
type: execute
wave: 1
depends_on: []
files_modified:
  - src/index.html
  - src/styles/main.css
  - src/assets/hero-3d.svg
  - src/scripts/main.js
autonomous: true
requirements:
  - REQ-01
  - REQ-02
  - REQ-03
  - REQ-04
  - REQ-05
estimate:
  tokens: 45000
  raw_tokens: 45000
  tasks: 3
  confidence: low
must_haves:
  truths:
    - "At 1440x900 desktop viewport, the global Navbar (EKO Labs logo, 5 anchor links, magenta 'Iniciar proyecto ↗' CTA) and the 2-column Hero section (badge, H1, subtitle, cyan 'Cotizar proyecto →' CTA, dark 'Explorar soluciones ⌄' CTA, and right 3D visual container) are completely visible above the fold without vertical scroll (REQ-01, REQ-02, Scenario 1)."
    - "Clicking 'Cotizar proyecto →' or 'Iniciar proyecto ↗' smoothly scrolls to #contacto with the contact form visible, and clicking 'Explorar soluciones ⌄' or any Navbar anchor smoothly scrolls to its target section without obscuring headings (REQ-03, Scenario 2)."
    - "At 360x800 mobile viewport (and 768x1024 tablet), the Hero stacks into 1 column, the Navbar collapses into an accessible hamburger button (#nav-toggle with aria-expanded, aria-controls='nav-menu', Escape key and link-click close), and horizontal overflow is zero (scrollWidth <= innerWidth) (REQ-01, REQ-04, Scenario 3)."
    - "If #hero-3d-img fails to load (error event) or does not complete within 3000ms (!img.complete || img.naturalWidth === 0), .hero-visual activates .hero-visual--fallback, hides the broken image, preserves min-height: 320px, and renders the dark radial gradient fallback without shifting the left column (REQ-05, Scenario 4)."
    - "Zero external font requests, zero CSS frameworks, and zero heavy JS libraries exist in the codebase; all styling uses semantic HTML5, CSS Grid/Flexbox, and CSS custom properties (#0B0B14, #22D3EE, #D946EF) matching 01-UI-SPEC.md."
  artifacts:
    - path: src/index.html
      provides: Semantic HTML5 landing page with global Navbar, Hero section, #servicios (4 pillars), lightweight #proyectos/#proceso/#nosotros/#faq anchors, and #contacto form
    - path: src/styles/main.css
      provides: Design tokens (:root CSS custom properties), 8-point spacing scale, 60/30/10 color system, responsive Grid/Flexbox layout, native smooth scroll, and .hero-visual--fallback styling
    - path: src/assets/hero-3d.svg
      provides: Luminous 3D abstract glass torus/ring SVG asset in cyan/blue/violet
    - path: src/scripts/main.js
      provides: Vanilla JS for accessible mobile hamburger menu, smooth anchor menu close, 3000ms/error 3D visual resilience handler, and inline contact form validation
  key_links:
    - from: src/index.html
      to: src/styles/main.css
      via: "<link rel=\"stylesheet\" href=\"./styles/main.css\">"
    - from: src/index.html
      to: src/assets/hero-3d.svg
      via: "<img id=\"hero-3d-img\" src=\"./assets/hero-3d.svg\" ...>"
    - from: src/index.html
      to: src/scripts/main.js
      via: "<script src=\"./scripts/main.js\" defer></script>"
    - from: src/scripts/main.js
      to: src/styles/main.css
      via: "Toggles .hero-visual--fallback on .hero-visual and .is-open on #nav-menu"
---

<objective>
Implement Phase 1 of EKO Labs (`HU-EKOLabs-01: Navegación Global y Hero Section`) using semantic HTML5, CSS Grid/Flexbox with CSS custom properties, a lightweight SVG 3D visual asset, and Vanilla JavaScript.

Purpose: Deliver the complete, responsive, accessible landing page experience matching the locked decisions in `01-CONTEXT.md` and the exact visual/copywriting contract in `01-UI-SPEC.md`, ready for Phase 2 Playwright E2E verification across `360x800`, `768x1024`, and `1440x900`.
Output: `src/index.html`, `src/styles/main.css`, `src/assets/hero-3d.svg`, `src/scripts/main.js`.
</objective>

<execution_context>
@~/.gemini/antigravity/gsd-core/workflows/execute-plan.md
@~/.gemini/antigravity/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/REQUIREMENTS.md
@.planning/ROADMAP.md
@.planning/01-CONTEXT.md
@.planning/01-UI-SPEC.md
</context>

<tasks>

<task type="tracer">
  <name>Task 1 (Tracer Slice): Semantic HTML5 Shell, Design Tokens, Global Navbar, Above-the-Fold Hero &amp; #contacto Anchor</name>
  <files>src/index.html, src/styles/main.css</files>
  <action>
Create the end-to-end vertical tracer slice wiring semantic HTML5 (`src/index.html`) to the CSS design-token stylesheet (`src/styles/main.css`) for the Global Navbar, 2-column Hero Section, and `#contacto` anchor target (implements REQ-01, REQ-02, REQ-03, REQ-04; Context Decisions 2, 3, 4; Scenario 1 &amp; 2 foundation).

In `src/index.html`:
- Use `&lt;!DOCTYPE html&gt;`, `&lt;html lang="es"&gt;`, UTF-8 charset, viewport meta `width=device-width, initial-scale=1.0`, descriptive `&lt;title&gt;EKO Labs — Estudio de desarrollo e innovación digital&lt;/title&gt;`, and `&lt;link rel="stylesheet" href="./styles/main.css"&gt;` plus `&lt;script src="./scripts/main.js" defer&gt;&lt;/script&gt;`. Do NOT include any Google Fonts, CDN links, or external CSS/JS libraries.
- Build `&lt;header class="site-header"&gt;` containing `&lt;nav class="navbar container" aria-label="Navegación principal"&gt;`:
  - Left brand link `&lt;a href="#hero" class="brand"&gt;` with an inline circular SVG emblem (cyan `#22D3EE` to magenta `#D946EF` gradient) and wordmark `EKO` (`font-weight: 600`, `#F8FAFC`) + `Labs` (`font-weight: 400`, `#94A3B8`).
  - Mobile toggle `&lt;button id="nav-toggle" class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Abrir menú de navegación"&gt;` with accessible hamburger icon (`min-width: 44px; min-height: 44px`).
  - Central navigation list `&lt;ul id="nav-menu" class="nav-menu"&gt;` with the 5 exact anchor links: `Servicios` (`#servicios`), `Proyectos` (`#proyectos`), `Proceso` (`#proceso`), `Nosotros` (`#nosotros`), `FAQ` (`#faq`), plus mobile-accessible or right-aligned primary Navbar CTA `&lt;a href="#contacto" class="btn btn--magenta nav-cta"&gt;Iniciar proyecto ↗&lt;/a&gt;`.
- Build `&lt;main&gt;` starting with `&lt;section id="hero" class="hero"&gt;`:
  - Left column `.hero__content`:
    - Eyebrow badge `&lt;p class="hero__eyebrow"&gt;ESTUDIO DE DESARROLLO E INNOVACIÓN DIGITAL&lt;/p&gt;`
    - Headline `&lt;h1 class="hero__title"&gt;Estudio de desarrollo e innovación digital&lt;/h1&gt;`
    - Subtitle `&lt;p class="hero__subtitle"&gt;Aceleramos el crecimiento de tu negocio construyendo su ecosistema digital. Desde plataformas web de alto rendimiento hasta aplicaciones móviles y software a medida.&lt;/p&gt;`
    - CTA group `.hero__actions`: primary `&lt;a href="#contacto" class="btn btn--cyan"&gt;Cotizar proyecto →&lt;/a&gt;` and secondary `&lt;a href="#servicios" class="btn btn--dark"&gt;Explorar soluciones ⌄&lt;/a&gt;`.
  - Right column `.hero-visual`:
    - Container with `&lt;img id="hero-3d-img" src="./assets/hero-3d.svg" alt="Render 3D abstracto luminoso de ecosistema digital EKO Labs" width="520" height="420" /&gt;` (asset created in Task 2).
- Include the `#contacto` section (`&lt;section id="contacto" class="section section--contact"&gt;`) as the tracer anchor target so clicking `"Cotizar proyecto →"` or `"Iniciar proyecto ↗"` resolves immediately in this slice.

In `src/styles/main.css`:
- Define `:root` CSS custom properties strictly matching `01-UI-SPEC.md`:
  - Colors: `--bg-canvas: #0B0B14`, `--bg-surface: #131222`, `--bg-visual: #06060D`, `--border-subtle: rgba(255, 255, 255, 0.08)`, `--text-primary: #F8FAFC`, `--text-secondary: #94A3B8`, `--accent-cyan: #22D3EE`, `--accent-magenta: #D946EF`, `--color-error: #F43F5E`, `--color-success: #10B981`.
  - Spacing (8-point grid): `--space-1: 4px`, `--space-2: 8px`, `--space-4: 16px`, `--space-6: 24px`, `--space-8: 32px`, `--space-12: 48px`, `--space-16: 64px`.
  - Typography: `--font-sans: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`, `--font-regular: 400`, `--font-semibold: 600`, `--text-sm: 0.875rem`, `--text-base: 1rem`, `--text-lg: 1.5rem`, `--text-hero: clamp(2rem, 4vw, 3rem)`.
- Base rules: `*, *::before, *::after { box-sizing: border-box; }`, `html { scroll-behavior: smooth; overflow-x: hidden; }`, `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }`, `body { margin: 0; background-color: var(--bg-canvas); color: var(--text-primary); font-family: var(--font-sans); line-height: 1.5; overflow-x: hidden; }`.
- Focus ring: `:focus-visible { outline: 2px solid var(--accent-cyan); outline-offset: 2px; }`.
- Sticky Navbar `.site-header`: `position: sticky; top: 0; z-index: 50; height: 64px` on mobile (`72px` at `>= 1024px`), `background: rgba(19, 18, 34, 0.88); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border-subtle);`.
- Mobile-first `.nav-menu` drawer (`position: fixed` or collapsible panel below header when `.is-open` is active) and desktop horizontal flex layout at `@media (min-width: 1024px)` hiding `#nav-toggle`. Ensure touch targets on `#nav-toggle` and mobile links are `min-width: 44px; min-height: 44px`.
- Hero layout: 1 column stacked on mobile (`&lt; 1024px`), 2 columns at `@media (min-width: 1024px)` with `grid-template-columns: 1.15fr 0.85fr; gap: var(--space-12); align-items: center; min-height: calc(100vh - 72px);` (and constrained vertical padding so Navbar + Hero fit completely above the fold in `1440x900`).
- `.hero-visual`: `background-color: var(--bg-visual); border: 1px solid var(--border-subtle); border-radius: 24px; min-height: 320px; overflow: hidden; position: relative; display: flex; align-items: center; justify-content: center;`.
- `.hero-visual--fallback`: hides `#hero-3d-img` (`display: none`) and applies `background: radial-gradient(circle at 50% 45%, rgba(34, 211, 238, 0.18), rgba(217, 70, 239, 0.14) 40%, #06060D 75%);`.
- Set `scroll-margin-top: 88px` on all `section[id]` elements.
  </action>
  <verify>
    <automated>test -f src/index.html &amp;&amp; test -f src/styles/main.css &amp;&amp; ! grep -qiE "fonts\.googleapis|cdn\.|bootstrap|tailwind" src/index.html src/styles/main.css &amp;&amp; grep -q "#0B0B14" src/styles/main.css &amp;&amp; grep -q "#22D3EE" src/styles/main.css &amp;&amp; grep -q "#D946EF" src/styles/main.css &amp;&amp; grep -q "scroll-behavior: smooth" src/styles/main.css &amp;&amp; grep -q "hero-visual--fallback" src/styles/main.css &amp;&amp; grep -q 'id="hero"' src/index.html &amp;&amp; grep -q 'id="contacto"' src/index.html</automated>
  </verify>
  <done>`src/index.html` and `src/styles/main.css` exist with zero external dependencies, all CSS design tokens (`#0B0B14`, `#22D3EE`, `#D946EF`), sticky Navbar, above-the-fold 2-column desktop / 1-column mobile Hero, and `#contacto` anchor target.</done>
</task>

<task type="auto">
  <name>Task 2: Luminous 3D Glass Torus/Ring SVG Asset &amp; Vanilla JS (Mobile Menu, Smooth Anchor Close, 3000ms 3D Resilience)</name>
  <files>src/assets/hero-3d.svg, src/scripts/main.js</files>
  <action>
Create the luminous 3D glass torus/ring SVG asset (`src/assets/hero-3d.svg`) and the Vanilla JavaScript controller (`src/scripts/main.js`) implementing accessible mobile navigation, smooth anchor menu handling, and the 3000ms/error 3D visual fallback (implements REQ-01, REQ-03, REQ-05; Context Decisions 1, 2, 4; Scenarios 2, 3, 4).

In `src/assets/hero-3d.svg`:
- Author a lightweight, self-contained SVG (`viewBox="0 0 520 420"`, zero external references) depicting an abstract luminous 3D glass torus/ring with layered cyan (`#22D3EE`), electric blue (`#38BDF8` / `#6366F1`), and violet/magenta (`#A855F7` / `#D946EF`) linear/radial gradients, soft Gaussian glow filters, and specular glass highlight arcs on a transparent/deep `#06060D` backdrop.

In `src/scripts/main.js`:
- Wrap initialization in a `DOMContentLoaded` listener (or run directly since `&lt;script defer&gt;` is used, guarding with `document.readyState` check).
- **1. Accessible Mobile Hamburger Menu (`#nav-toggle` &amp; `#nav-menu`):**
  - Toggle `.is-open` on `#nav-menu` when `#nav-toggle` is clicked.
  - Update `aria-expanded` on `#nav-toggle` between `"true"` and `"false"`, and update `aria-label` between `"Cerrar menú de navegación"` and `"Abrir menú de navegación"`.
  - Listen for `keydown` (`event.key === "Escape"`): if menu is open, close it, reset `aria-expanded="false"`, and return focus to `#nav-toggle`.
  - Listen for clicks on all anchor links inside `#nav-menu` (and `.nav-cta` if inside/adjacent on mobile): close the mobile menu (`is-open` removed, `aria-expanded="false"`) so smooth scroll to the target section is unobstructed.
- **2. 3D Visual Resilience Handler (`#hero-3d-img` &amp; `.hero-visual`):**
  - Query `#hero-3d-img` and `.hero-visual`.
  - Define `activateFallback()` that adds `.hero-visual--fallback` to `.hero-visual`, sets `img.setAttribute("aria-hidden", "true")`, and clears the timeout.
  - Attach `error` event listener on `#hero-3d-img` calling `activateFallback()`.
  - Attach `load` event listener on `#hero-3d-img`: if `img.naturalWidth &gt; 0`, clear the `3000ms` timeout and ensure `.hero-visual--fallback` is not applied.
  - Start a `3000ms` `setTimeout`: if `!img.complete || img.naturalWidth === 0`, call `activateFallback()`.
  - Also check synchronously on init: if `img.complete &amp;&amp; img.naturalWidth === 0`, call `activateFallback()` immediately (handles cached broken image before listener attachment).
- **3. Inline Contact Form Validation (`#contact-form`):**
  - Handle `submit` event with `event.preventDefault()`.
  - Validate `Nombre` (non-empty trimmed) and `Correo electrónico` (valid email format).
  - On invalid input: render exact error string `"Por favor completa los campos requeridos (nombre y correo válido) para continuar."` in `#form-status` with `.form-status--error` (`#F43F5E`) and mark invalid inputs with `aria-invalid="true"`.
  - On valid input: render exact success string `"¡Solicitud recibida! Nuestro equipo te contactará en menos de 24 horas."` in `#form-status` with `.form-status--success` (`#10B981`), clear `aria-invalid`, and reset the form.
  </action>
  <verify>
    <automated>test -f src/assets/hero-3d.svg &amp;&amp; test -f src/scripts/main.js &amp;&amp; node --check src/scripts/main.js &amp;&amp; grep -q "&lt;svg" src/assets/hero-3d.svg &amp;&amp; grep -q "3000" src/scripts/main.js &amp;&amp; grep -q "hero-visual--fallback" src/scripts/main.js &amp;&amp; grep -q "aria-expanded" src/scripts/main.js &amp;&amp; grep -q "Escape" src/scripts/main.js</automated>
  </verify>
  <done>`src/assets/hero-3d.svg` renders a self-contained luminous 3D glass torus/ring SVG, and `src/scripts/main.js` passes `node --check` with accessible mobile menu controls, 3000ms/error 3D fallback handler, and inline form validation.</done>
</task>

<task type="auto">
  <name>Task 3: Below-the-Fold Sections (#servicios 4 Commercial Pillars, Anchor Sections, and #contacto Form)</name>
  <files>src/index.html, src/styles/main.css</files>
  <action>
Complete the below-the-fold sections in `src/index.html` and their responsive Grid/Flexbox styles in `src/styles/main.css` so every Navbar link and Hero CTA resolves to semantic, styled content matching `01-UI-SPEC.md` and `PROJECT.md` (implements REQ-01, REQ-03, REQ-04; Context Decision 2; Scenarios 2 &amp; 3).

In `src/index.html` (below `&lt;section id="hero"&gt;` inside `&lt;main&gt;`):
- **`#servicios` (`&lt;section id="servicios" class="section"&gt;`):**
  - Heading `&lt;h2&gt;Soluciones digitales diseñadas para escalar&lt;/h2&gt;` and concise intro.
  - 4-card grid `.services-grid` for the 4 commercial pillars from `PROJECT.md`:
    1. `Desarrollo Web Estratégico` — Landing pages, sitios corporativos y plataformas e-commerce enfocadas en rendimiento, velocidad y conversión.
    2. `Aplicaciones Móviles` — Apps nativas o multiplataforma para llevar ideas y servicios directamente al bolsillo de los usuarios.
    3. `Software a Medida y Arquitectura` — Paneles administrativos, arquitecturas escalables y herramientas digitales personalizadas para operaciones complejas.
    4. `Consultoría UX/UI e Innovación` — Análisis de flujos de venta, prototipado interactivo para validar ideas antes de programar e integración de Inteligencia Artificial.
- **Lightweight Anchor Sections:**
  - `#proyectos` (`&lt;section id="proyectos" class="section"&gt;`): Brief showcase summary of digital ecosystems delivered.
  - `#proceso` (`&lt;section id="proceso" class="section"&gt;`): Brief 3-step studio workflow summary (Descubrimiento y UX/UI, Arquitectura y Desarrollo, Lanzamiento y Escalamiento).
  - `#nosotros` (`&lt;section id="nosotros" class="section"&gt;`): Brief overview of EKO Labs as a specialized digital development and UX/UI studio.
  - `#faq` (`&lt;section id="faq" class="section"&gt;`): Concise 2-3 item FAQ using semantic `&lt;details&gt;`/`&lt;summary&gt;` elements.
- **`#contacto` (`&lt;section id="contacto" class="section section--contact"&gt;`):**
  - Populate the `#contacto` section with the visible contact form `#contact-form` (`novalidate` so JS controls inline `#F43F5E` validation) inside a `--bg-surface` (`#131222`) card with `--border-subtle`:
    - `Nombre` (`&lt;input id="contact-name" name="name" type="text" required&gt;`)
    - `Correo electrónico` (`&lt;input id="contact-email" name="email" type="email" required&gt;`)
    - `Tipo de proyecto` (`&lt;select id="contact-type" name="projectType"&gt;` with options matching the 4 pillars)
    - `Mensaje` (`&lt;textarea id="contact-message" name="message" rows="4"&gt;&lt;/textarea&gt;`)
    - Submit button `&lt;button type="submit" class="btn btn--cyan"&gt;Enviar solicitud →&lt;/button&gt;`
    - Live status region `&lt;p id="form-status" class="form-status" role="status" aria-live="polite"&gt;&lt;/p&gt;`
- Add `&lt;footer class="site-footer"&gt;` with `© EKO Labs — Estudio de desarrollo e innovación digital`.

In `src/styles/main.css`:
- Style `.section` (`padding-block: var(--space-8)` mobile, `var(--space-16)` desktop), `.services-grid` (`grid-template-columns: 1fr` on `360px` mobile, `repeat(2, minmax(0, 1fr))` at `>= 768px` tablet/desktop, `gap: var(--space-6)`), `.service-card` (`background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 16px; padding: var(--space-6);`).
- Style `.contact-card` (`background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 24px; padding: var(--space-6); max-width: 640px;`) and form controls (`background: var(--bg-visual); border: 1px solid var(--border-subtle); color: var(--text-primary); border-radius: 8px; padding: 12px var(--space-4); width: 100%;`), `[aria-invalid="true"]` (`border-color: var(--color-error)`), `.form-status--error` (`color: var(--color-error)`), and `.form-status--success` (`color: var(--color-success)`).
- Style semantic `&lt;details&gt;` FAQ items and `.site-footer` ensuring zero horizontal overflow at `360px`, `768px`, and `1440px`.
  </action>
  <verify>
    <automated>for id in hero servicios proyectos proceso nosotros faq contacto; do grep -q "id=\"$id\"" src/index.html || exit 1; done &amp;&amp; grep -q "Desarrollo Web Estratégico" src/index.html &amp;&amp; grep -q "Aplicaciones Móviles" src/index.html &amp;&amp; grep -q "Software a Medida y Arquitectura" src/index.html &amp;&amp; grep -q "Consultoría UX/UI e Innovación" src/index.html &amp;&amp; grep -q "Enviar solicitud →" src/index.html &amp;&amp; grep -q "services-grid" src/styles/main.css &amp;&amp; grep -q "contact-card" src/styles/main.css</automated>
  </verify>
  <done>All 6 anchor sections (`#servicios` with 4 pillars, `#proyectos`, `#proceso`, `#nosotros`, `#faq`, `#contacto` with visible form) and footer are implemented in `src/index.html` and styled responsively in `src/styles/main.css` matching `01-UI-SPEC.md`.</done>
</task>

</tasks>

<threat_model>
## Trust Boundaries

| Boundary | Description |
|----------|-------------|
| Browser → Static Assets (`index.html` / `hero-3d.svg`) | Untrusted or slow network conditions could fail to load the 3D visual asset or cause layout instability. |
| User Input → Contact Form (`#contact-form` in `main.js`) | User-supplied strings (`Nombre`, `Correo electrónico`, `Mensaje`) cross into client-side validation and DOM status updates. |

## STRIDE Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation Plan |
|-----------|----------|-----------|----------|-------------|-----------------|
| T-01-01 | Tampering / XSS | `src/scripts/main.js` (`#form-status`) | medium | mitigate | Use `textContent` (never `innerHTML`) when writing validation error/success messages into `#form-status`. |
| T-01-02 | Availability / Degraded UX | `src/scripts/main.js` (`#hero-3d-img`) | medium | mitigate | Listen for `error` event and enforce `3000ms` timeout to switch `.hero-visual` to `.hero-visual--fallback` with `min-height: 320px`. |
| T-01-03 | Information Disclosure / Privacy | `src/index.html` &amp; `src/styles/main.css` | low | mitigate | Zero external requests (no Google Fonts, no third-party CDNs, no tracking scripts). |
| T-01-SC | Tampering | Package manager installs | low | accept | Phase 1 uses zero npm/pip/cargo runtime dependencies; no package installs occur in this phase. |
</threat_model>

<verification>
1. **Requirements &amp; Gherkin Traceability Check:**
   - `REQ-01` (Global Navbar): Verified by `src/index.html` (`EKO Labs`, 5 anchor links, `Iniciar proyecto ↗` magenta CTA, `#nav-toggle` with `aria-expanded` &amp; `aria-controls="nav-menu"`) and `src/scripts/main.js` (Escape + link-click close).
   - `REQ-02` (Hero Section): Verified by `src/index.html` &amp; `src/styles/main.css` (2-column desktop `1.15fr 0.85fr` above-the-fold at `1440x900`, exact Spanish copywriting, cyan `Cotizar proyecto →` and dark `Explorar soluciones ⌄` CTAs, `border-radius: 24px` 3D container).
   - `REQ-03` (Anchor Navigation): Verified by `scroll-behavior: smooth` in `src/styles/main.css`, `scroll-margin-top: 88px` on all `section[id]`, and mobile drawer close on link click in `src/scripts/main.js`.
   - `REQ-04` (Responsiveness &amp; Zero Overflow): Verified by `overflow-x: hidden` on `html, body`, 1-column mobile Hero stacking below `1024px`, 2-column `#servicios` grid at `>= 768px`.
   - `REQ-05` (3D Visual Resilience): Verified by `error` listener + `3000ms` `setTimeout` in `src/scripts/main.js` activating `.hero-visual--fallback` in `src/styles/main.css` with `min-height: 320px`.
2. **Static Verification Command:**
   - Run `node --check src/scripts/main.js` and verify all required IDs, exact Spanish strings, color tokens (`#0B0B14`, `#22D3EE`, `#D946EF`), and zero external URLs across `src/`.
</verification>

<success_criteria>
- `src/index.html`, `src/styles/main.css`, `src/assets/hero-3d.svg`, and `src/scripts/main.js` are created and valid.
- Zero external font requests, zero CSS frameworks, and zero JS libraries are referenced.
- Exact Spanish copywriting and `#0B0B14` / `#22D3EE` / `#D946EF` color tokens from `01-UI-SPEC.md` are implemented.
- All 4 Gherkin scenarios (Desktop 1440x900 above-the-fold, Anchor navigation, Mobile 360x800 accessible menu &amp; zero overflow, 3000ms/error 3D fallback) have complete, testable implementation hooks ready for Phase 2 Playwright verification.
</success_criteria>

<output>
Create `.planning/01-SUMMARY.md` when Phase 1 execution is complete.
</output>
