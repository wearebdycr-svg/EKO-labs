---
phase: 07-cierre-footer
plan: 07
type: execute
wave: 1
depends_on:
  - 01-estructura-base-hero
  - 02-e2e-playwright
  - 06-contacto-briefing
files_modified:
  - src/index.html
  - src/styles/main.css
  - src/scripts/main.js
  - test/hu-ekolabs-06.spec.js
autonomous: true
requirements:
  - HU-EKOLabs-06-Escenario-1
  - HU-EKOLabs-06-Escenario-2
  - HU-EKOLabs-06-Escenario-3
  - HU-EKOLabs-06-Escenario-4
must_haves:
  truths:
    - "En escritorio (>= 1024px), el bloque Pre-Footer muestra el eyebrow '¿LISTO PARA EMPEZAR?', el titular H2 'Let's build something that moves you forward.' alineado a la izquierda con font-size clamp(1.75rem, 4vw, 3rem) y el subtítulo 'Transformemos tu visión en un producto digital escalable y de alto rendimiento.' sobre la línea divisoria horizontal."
    - "Debajo de la línea divisoria horizontal, el <footer> institucional se distribuye en 3 áreas en escritorio (>= 1024px): Logo 'EKO Labs' a la izquierda, <nav aria-label='Navegación secundaria'> con los 5 enlaces ('Servicios', 'Proyectos', 'Proceso', 'Nosotros', 'FAQ') + botón magenta 'Iniciar proyecto ↗' al centro, y '© 2026 EKO Labs. Todos los derechos reservados.' a la derecha."
    - "Al hacer clic en 'Iniciar proyecto ↗' dentro del Footer, la página realiza desplazamiento suave hacia #contacto y coloca el foco activo (document.activeElement) en el primer input 'Nombre' (#contact-name)."
    - "En móvil (360px), el titular H2 escala fluidamente mediante clamp(1.75rem, 4vw, 3rem) sin desbordamiento horizontal (scrollWidth <= innerWidth), y los elementos del Footer se apilan verticalmente centrados con espaciado mínimo de 16px entre bloques."
    - "El texto de copyright se lee exactamente '© 2026 EKO Labs. Todos los derechos reservados.' con contraste legible (>= 4.5:1) sobre el fondo oscuro."
  artifacts:
    - path: src/index.html
      provides: Sección Pre-Footer (#cierre) al final de <main> y <footer class="site-footer"> semántico con Logo, <nav aria-label="Navegación secundaria"> (5 enlaces + botón magenta) y copyright exacto
    - path: src/styles/main.css
      provides: Estilos responsivos de .closing-callout, .closing-callout__title con clamp(1.75rem, 4vw, 3rem), .site-footer con border-top divisorio, .footer-bar (apilado centrado con gap >= 16px en móvil y 3 áreas en >= 1024px), .footer-nav y .footer-copy
    - path: src/scripts/main.js
      provides: Función initFooterCta() que intercepta el clic en .footer-cta, realiza scrollIntoView suave hacia #contacto y enfoca #contact-name con focus({ preventScroll: true })
    - path: test/hu-ekolabs-06.spec.js
      provides: Suite E2E Playwright cubriendo los 4 escenarios Gherkin en 360x800, 768x1024 y 1440x900
  key_links:
    - from: src/index.html
      to: src/scripts/main.js
      via: "Selector .footer-cta[href='#contacto'] apuntando a #contacto y #contact-name"
    - from: src/index.html
      to: src/styles/main.css
      via: "Clases .closing-callout, .closing-callout__title, .site-footer, .footer-bar, .footer-nav, .footer-nav__list, .footer-cta, .footer-copy"
    - from: test/hu-ekolabs-06.spec.js
      to: src/index.html
      via: "Locators semánticos footer, nav[aria-label='Navegación secundaria'], #cierre, #contacto, #contact-name y verificación de boundingBox/getComputedStyle"
---

<objective>
Implementar la Fase 7 (`HU-EKOLabs-06: Cierre de Marca (Callout Final) y Footer Institucional`), añadiendo la franja Pre-Footer de cierre y actualizando `<footer>` con su navegación secundaria, CTA magenta con foco automático en `#contact-name`, tipografía fluida `clamp(1.75rem, 4vw, 3rem)`, diseño responsivo en 3 áreas (`>= 1024px`) y apilado centrado (`360px`), junto con la suite E2E en Playwright (`test/hu-ekolabs-06.spec.js`).
</objective>

<execution_context>
- [07-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/07-CONTEXT.md)
- [07-UI-SPEC.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/07-UI-SPEC.md)
- [src/index.html](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/src/index.html)
- [src/styles/main.css](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/src/styles/main.css)
- [src/scripts/main.js](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/src/scripts/main.js)
</execution_context>

<tasks>

<task type="auto">
  <name>Task 1: Marcado HTML5 semántico del Pre-Footer y Footer Institucional</name>
  <files>src/index.html</files>
  <action>
1. Al final de `<main>`, inmediatamente después de `<section id="contacto">`, agregar la sección Pre-Footer:
   - `<section id="cierre" class="section closing-callout" aria-labelledby="closing-title">`
   - Contenedor `.container`:
     - `<p class="closing-callout__eyebrow">¿LISTO PARA EMPEZAR?</p>`
     - `<h2 id="closing-title" class="closing-callout__title">Let's build something that moves you forward.</h2>`
     - `<p class="closing-callout__subtitle">Transformemos tu visión en un producto digital escalable y de alto rendimiento.</p>`
2. Reemplazar el `<footer class="site-footer">` provisional por la estructura completa de `HU-EKOLabs-06`:
   - `<footer class="site-footer">` con `.container.footer-bar`:
     - **Izquierda:** `<a href="#top" class="brand footer-brand" aria-label="EKO Labs - Volver al inicio">` con el emblema SVG (usando `id="footerBrandGrad"` único para evitar colisión de IDs en el DOM) y `<span class="brand__wordmark"><strong class="brand__eko">EKO</strong> <span class="brand__labs">Labs</span></span>`.
     - **Centro:** `<nav class="footer-nav" aria-label="Navegación secundaria">` conteniendo:
       - `<ul class="footer-nav__list">` con los 5 enlaces exactos: `Servicios` (`#servicios`), `Proyectos` (`#proyectos`), `Proceso` (`#proceso`), `Nosotros` (`#nosotros`), `FAQ` (`#faq`).
       - `<a href="#contacto" class="btn btn--magenta footer-cta">Iniciar proyecto ↗</a>`
     - **Derecha:** `<p class="footer-copy">© 2026 EKO Labs. Todos los derechos reservados.</p>`
  </action>
  <verify>
    <automated>grep -n "Navegación secundaria\|closing-callout\|Todos los derechos reservados" src/index.html</automated>
  </verify>
  <done>
    - `src/index.html` contiene la sección `#cierre` con los textos exactos y `<footer class="site-footer">` con las 3 áreas semánticas y sin IDs SVG duplicados.
  </done>
</task>

<task type="auto">
  <name>Task 2: Estilos responsivos del Pre-Footer y Footer en CSS</name>
  <files>src/styles/main.css</files>
  <action>
1. Añadir estilos para `.closing-callout`:
   - `padding-block: var(--space-12);` (y `var(--space-16)` en `>= 1024px`).
   - `.closing-callout__eyebrow`: `margin: 0 0 var(--space-2); font-size: 0.75rem; font-weight: var(--font-semibold); letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent-cyan);`.
   - `.closing-callout__title`: `margin: 0 0 var(--space-4); font-size: clamp(1.75rem, 4vw, 3rem); font-weight: 700; line-height: 1.15; letter-spacing: -0.02em; color: var(--text-primary); overflow-wrap: break-word;`.
   - `.closing-callout__subtitle`: `margin: 0; max-width: 60ch; font-size: var(--text-base); line-height: 1.6; color: var(--text-secondary);`.
2. Actualizar `.site-footer` y añadir `.footer-bar`, `.footer-nav`, `.footer-nav__list`, `.footer-nav__link`, `.footer-cta`, `.footer-copy`:
   - `.site-footer`: `border-top: 1px solid var(--border-subtle); padding-block: var(--space-8); color: var(--text-secondary); font-size: var(--text-sm);`.
   - Móvil base (`< 768px`, incluyendo `360px`):
     - `.footer-bar`: `display: flex; flex-direction: column; align-items: center; text-align: center; gap: var(--space-6);` (`24px >= 16px`).
     - `.footer-nav`: `display: flex; flex-direction: column; align-items: center; gap: var(--space-4);`.
     - `.footer-nav__list`: `list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-2) var(--space-4);`.
     - `.footer-nav__link`: `display: inline-flex; align-items: center; min-height: 44px; padding-inline: var(--space-1); color: var(--text-secondary); transition: color 0.15s ease;` + `:hover` / `:focus-visible` en `var(--text-primary)`.
     - `.footer-copy`: `margin: 0; color: var(--text-secondary); font-size: var(--text-sm);`.
   - Tablet (`>= 768px`):
     - `.footer-nav`: `flex-direction: row; flex-wrap: wrap; justify-content: center; gap: var(--space-6);`.
   - Escritorio (`>= 1024px`):
     - `.footer-bar`: `flex-direction: row; align-items: center; justify-content: space-between; text-align: left; gap: var(--space-6);`.
     - `.footer-nav`: `flex-wrap: nowrap; gap: var(--space-6);`.
     - `.footer-nav__list`: `flex-wrap: nowrap; gap: var(--space-6);`.
     - `.footer-copy`: `text-align: right; white-space: nowrap;`.
  </action>
  <verify>
    <automated>grep -n "clamp(1.75rem, 4vw, 3rem)\|footer-bar\|footer-nav" src/styles/main.css</automated>
  </verify>
  <done>
    - `src/styles/main.css` implementa `clamp(1.75rem, 4vw, 3rem)`, la línea divisoria horizontal, el layout de 3 áreas en `>= 1024px` y el apilado vertical centrado con `gap >= 16px` en `360px`.
  </done>
</task>

<task type="auto">
  <name>Task 3: Scroll suave y foco activo en `#contact-name` desde el CTA del Footer</name>
  <files>src/scripts/main.js</files>
  <action>
1. Añadir `initFooterCta()` en `src/scripts/main.js`:
   - Seleccionar `.footer-cta[href="#contacto"]`, `#contacto` y `#contact-name`.
   - En el evento `click`:
     - `event.preventDefault();`
     - Detectar `window.matchMedia("(prefers-reduced-motion: reduce)").matches`.
     - Ejecutar `contactSection.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });`.
     - Ejecutar `nameInput.focus({ preventScroll: true });` para colocar el foco activo en el primer input `"Nombre"` sin romper el desplazamiento suave.
     - Actualizar el hash de forma limpia con `if (window.history && typeof window.history.replaceState === "function") { window.history.replaceState(null, "", "#contacto"); }`.
2. Invocar `initFooterCta()` dentro de `init()`.
  </action>
  <verify>
    <automated>grep -n "initFooterCta" src/scripts/main.js</automated>
  </verify>
  <done>
    - Al hacer clic en `"Iniciar proyecto ↗"` dentro del Footer, la página se desplaza suavemente hasta `#contacto` y `#contact-name` recibe el foco activo.
  </done>
</task>

<task type="auto">
  <name>Task 4: Suite E2E Playwright para HU-EKOLabs-06 (`test/hu-ekolabs-06.spec.js`)</name>
  <files>test/hu-ekolabs-06.spec.js</files>
  <action>
Crear `test/hu-ekolabs-06.spec.js` cubriendo los 4 escenarios Gherkin y responsividad en `1440x900`, `768x1024` y `360x800`:
1. **Escenario 1 (Renderizado en escritorio >= 1024px):**
   - Scroll al final del documento en `1440x900`.
   - Verificar eyebrow `"¿LISTO PARA EMPEZAR?"`, H2 `"Let's build something that moves you forward."` alineado a la izquierda, subtítulo exacto, línea divisoria horizontal visible (`borderTopWidth` > 0 en `footer.site-footer`), y barra del Footer distribuida horizontalmente en 3 áreas (Logo a la izquierda, `<nav aria-label="Navegación secundaria">` con los 5 enlaces + botón magenta `"Iniciar proyecto ↗"` al centro, y copyright a la derecha; validar orden de `boundingBox().x`).
2. **Escenario 2 (Acción del botón CTA del Footer):**
   - Hacer scroll hasta el Footer, hacer clic en `"Iniciar proyecto ↗"` dentro de `footer`.
   - Verificar que la página se desplaza hacia `#contacto` (viewport muestra `#contacto` y `window.scrollY` disminuye hacia `#contacto`) y que `document.activeElement` es `#contact-name` (`input[name="name"]`).
3. **Escenario 3 (Adaptabilidad en móvil 360px):**
   - En `360x800`, verificar que el H2 usa `clamp(1.75rem, 4vw, 3rem)` (tamaño computado >= `28px` y <= `48px`, `~28px` en `360px`), no hay desbordamiento horizontal (`document.documentElement.scrollWidth <= window.innerWidth`), y los 3 bloques del Footer (marca, navegación, copyright) están apilados verticalmente (`y` creciente), centrados y con separación vertical `>= 16px` entre bloques.
4. **Escenario 4 (Verificación de copyright y contraste):**
   - Verificar texto exacto `"© 2026 EKO Labs. Todos los derechos reservados."` dentro de `footer` y comprobar contraste WCAG AA (`>= 4.5:1`) respecto al fondo oscuro `#0B0B14`.
5. Ejecutar `npx playwright test` (tanto `hu-ekolabs-06.spec.js` como la suite completa `01`–`06`) para confirmar `0` regresiones.
  </action>
  <verify>
    <automated>npx playwright test test/hu-ekolabs-06.spec.js</automated>
  </verify>
  <done>
    - Todas las pruebas de `test/hu-ekolabs-06.spec.js` y la suite completa `test/hu-ekolabs-01.spec.js` a `06.spec.js` pasan sin fallos.
  </done>
</task>

</tasks>

<verification>
- Ejecutar `npx playwright test test/hu-ekolabs-06.spec.js` y verificar 100% en verde.
- Ejecutar `npx playwright test` (suite completa `01`–`06`) y verificar `0` fallos / `0` regresiones.
</verification>

<success_criteria>
- Pre-Footer y Footer implementados fielmente según `07-CONTEXT.md` y `07-UI-SPEC.md`.
- Los 4 escenarios Gherkin de `HU-EKOLabs-06` automatizados y pasando en Playwright en `360x800`, `768x1024` y `1440x900`.
</success_criteria>
