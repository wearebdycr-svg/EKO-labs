---
phase: 05-casos-estudio
plan: 05
type: execute
wave: 1
depends_on:
  - 01-estructura-base-hero
  - 02-e2e-playwright
  - 03-bento-grid-pilares
  - 04-metodologia-stack
files_modified:
  - src/assets/project-saas.webp
  - src/assets/project-ecommerce.webp
  - src/assets/project-mobile.webp
  - src/index.html
  - src/styles/main.css
  - test/hu-ekolabs-04.spec.js
autonomous: true
requirements:
  - HU-EKOLabs-04-Escenario-1
  - HU-EKOLabs-04-Escenario-2
  - HU-EKOLabs-04-Escenario-3
  - HU-EKOLabs-04-Escenario-4
must_haves:
  truths:
    - "En escritorio (>= 1024px, verificado en 1024x768 y 1440x900), #proyectos presenta 3 tarjetas de igual ancho (grid-template-columns: repeat(3, 1fr)) con altura uniforme (align-items: stretch), contenedor superior de imagen con relación de aspecto 16:10 y textos alineados a la izquierda."
    - "En tablet (768x1024) y móvil (375x812), las tarjetas pasan a 1 columna (1fr) con ancho máximo 100% y separación vertical de 24px, manteniendo intacta la relación de aspecto 16:10 en las imágenes superiores y sin desbordamiento horizontal."
    - "Cuando una descripción supera las 3 líneas de texto en escritorio, todas las tarjetas crecen de manera flexible en altura compartida dentro de la fila CSS Grid para evitar desnivelación en los bordes inferiores."
    - "Al hacer :hover sobre cualquiera de las 3 tarjetas, la imagen interna aplica transform: scale(1.03) con transition: 300ms ease sin desbordar los bordes redondeados del contenedor (overflow: hidden)."
    - "Las 3 imágenes WebP (project-saas.webp, project-ecommerce.webp, project-mobile.webp) tienen dimensiones 16:10, loading='lazy', decoding='async' y atributo alt descriptivo para accesibilidad y SEO."
  artifacts:
    - path: src/assets/project-saas.webp
      provides: Visual 3D de capas apiladas en formato WebP 16:10 (800x500) para Plataforma SaaS B2B
    - path: src/assets/project-ecommerce.webp
      provides: Visual 3D de cápsula luminosa en formato WebP 16:10 (800x500) para Comercio digital
    - path: src/assets/project-mobile.webp
      provides: Visual 3D de capas apiladas en formato WebP 16:10 (800x500) para Aplicación de servicios
    - path: src/index.html
      provides: Sección #proyectos semántica con cabecera y 3 <article class="project-card">
    - path: src/styles/main.css
      provides: Estilos responsivos de .projects-grid, .project-card, .project-card__media (16:10), .project-card__img (:hover scale(1.03)) y .project-card__body
    - path: test/hu-ekolabs-04.spec.js
      provides: Suite E2E Playwright cubriendo los 4 escenarios Gherkin en 375x812, 768x1024, 1024x768 y 1440x900
  key_links:
    - from: src/index.html
      to: src/styles/main.css
      via: "Clases .projects-header, .projects-eyebrow, .projects-title, .projects-subtitle, .projects-grid, .project-card, .project-card__media, .project-card__img, .project-card__body, .project-card__category, .project-card__title y .project-card__desc en #proyectos"
    - from: src/index.html
      to: src/assets/
      via: "Rutas assets/project-saas.webp, assets/project-ecommerce.webp y assets/project-mobile.webp"
    - from: test/hu-ekolabs-04.spec.js
      to: src/index.html
      via: "Selectores #proyectos, #proyectos-title, .projects-grid, .project-card, .project-card__media, .project-card__img y .project-card__desc"
---

<objective>
Implementar la Fase 5 (`HU-EKOLabs-04: Casos de Estudio / Resultados Diseñados`) en `#proyectos`, respetando las decisiones cerradas en [05-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/05-CONTEXT.md) y el contrato visual aprobado en [05-UI-SPEC.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/05-UI-SPEC.md), con generación de 3 assets WebP `16:10` y verificación E2E completa en Playwright.
</objective>

<execution_context>
@~/.gemini/antigravity/gsd-core/workflows/execute-plan.md
@~/.gemini/antigravity/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/ROADMAP.md
@.planning/05-CONTEXT.md
@.planning/05-UI-SPEC.md
@src/index.html
@src/styles/main.css
@playwright.config.js
@test/hu-ekolabs-03.spec.js
</context>

<tasks>
  <task type="auto">
    <name>Task 1: Generar 3 visuales 3D dark-mode en formato WebP 16:10 (800x500) en src/assets/</name>
    <files>src/assets/project-saas.webp, src/assets/project-ecommerce.webp, src/assets/project-mobile.webp</files>
    <action>
      Generar 3 imágenes WebP optimizadas de `800x500` px (relación de aspecto `16:10`) con estética dark-mode (`#06060D` / `#0B0B14`, reflejos cian `#22D3EE` y magenta/violeta `#D946EF`):
      1. `src/assets/project-saas.webp`: Visual 3D de capas apiladas translúcidas con núcleo luminoso para `"Plataforma SaaS B2B"`.
      2. `src/assets/project-ecommerce.webp`: Visual 3D de cápsula luminosa flotante con anillo orbital para `"Comercio digital"`.
      3. `src/assets/project-mobile.webp`: Visual 3D de capas apiladas con acento cian/violeta para `"Aplicación de servicios"`.
      Verificar que cada archivo exista en `src/assets/`, tenga formato WebP válido, dimensiones `800x500` (`16:10`) y tamaño ligero (< 100 KB).
    </action>
    <verify>
      <automated>ls -lh src/assets/project-*.webp</automated>
    </verify>
    <done>Los 3 archivos WebP `16:10` existen en `src/assets/` y están listos para ser referenciados desde `src/index.html`.</done>
  </task>

  <task type="auto">
    <name>Task 2: Actualizar src/index.html con la sección #proyectos semántica y las 3 tarjetas de casos de estudio</name>
    <files>src/index.html</files>
    <action>
      Reemplazar el bloque actual de `<section id="proyectos" class="section">` (líneas 229–253) manteniendo `id="proyectos"` y agregando `aria-labelledby="proyectos-title"`:
      1. **Cabecera (`.projects-header`):**
         - Eyebrow `<p class="projects-eyebrow">`: `PORTAFOLIO &amp; CASOS DE ÉXITO`
         - Titular `<h2 id="proyectos-title" class="projects-title">`: `Resultados diseñados con estrategia y código`
         - Subtítulo `<p class="projects-subtitle">`: `Casos reales donde combinamos diseño centrado en el usuario e ingeniería robusta.`
      2. **Grid de 3 Tarjetas (`<div class="projects-grid">` con 3 `<article class="project-card">`):**
         - **Tarjeta 1:**
           - `.project-card__media`: `<img src="assets/project-saas.webp" alt="Visual 3D de capas apiladas representando la arquitectura de la Plataforma SaaS B2B" width="800" height="500" loading="lazy" decoding="async" class="project-card__img" />`
           - `.project-card__body`:
             - `<p class="project-card__category">SOFTWARE A MEDIDA · SAAS</p>`
             - `<h3 class="project-card__title">Plataforma SaaS B2B</h3>`
             - `<p class="project-card__desc">Rediseñamos flujos operativos críticos y paneles en tiempo real, reduciendo 40% los tiempos de gestión y mejorando la retención de equipos.</p>`
         - **Tarjeta 2:**
           - `.project-card__media`: `<img src="assets/project-ecommerce.webp" alt="Visual 3D de cápsula luminosa representando la arquitectura de Comercio digital" width="800" height="500" loading="lazy" decoding="async" class="project-card__img" />`
           - `.project-card__body`:
             - `<p class="project-card__category">DESARROLLO WEB · E-COMMERCE</p>`
             - `<h3 class="project-card__title">Comercio digital</h3>`
             - `<p class="project-card__desc">Optimizamos el catálogo, checkout en un paso y rendimiento web, logrando +32% en tasa de conversión y cargas por debajo de 1.2 segundos.</p>`
         - **Tarjeta 3:**
           - `.project-card__media`: `<img src="assets/project-mobile.webp" alt="Visual 3D de capas apiladas representando la interfaz de la Aplicación de servicios" width="800" height="500" loading="lazy" decoding="async" class="project-card__img" />`
           - `.project-card__body`:
             - `<p class="project-card__category">APP MÓVIL · UX/UI</p>`
             - `<h3 class="project-card__title">Aplicación de servicios</h3>`
             - `<p class="project-card__desc">Diseñamos una experiencia móvil fluida para descubrir, solicitar y dar seguimiento a servicios en tiempo real con 98% de satisfacción.</p>`
      No agregar enlaces ni botones dentro de las tarjetas (tarjetas informativas estáticas según `05-CONTEXT.md`).
    </action>
    <verify>
      <automated>grep -n "proyectos-title" src/index.html && grep -c "project-card\"" src/index.html</automated>
    </verify>
    <done>`#proyectos` en `src/index.html` contiene la cabecera exacta, 3 `<article class="project-card">` y sus imágenes `16:10` con `alt` descriptivo.</done>
  </task>

  <task type="auto">
    <name>Task 3: Implementar los estilos responsivos y hover de #proyectos en src/styles/main.css</name>
    <files>src/styles/main.css</files>
    <action>
      Agregar en `src/styles/main.css` los estilos para la sección `#proyectos` siguiendo `05-UI-SPEC.md`:
      1. **Cabecera:** `.projects-header`, `.projects-eyebrow` (`--accent-cyan`, `0.875rem`, `600`, `uppercase`, `letter-spacing: 0.1em`), `.projects-title` (`clamp(1.875rem, 3.2vw, 2.75rem)`, `line-height: 1.15`, `600`), `.projects-subtitle` (`--text-secondary`, `1rem`, `max-width: 60ch`, `margin-bottom: var(--space-12)`).
      2. **Grid de Proyectos (`.projects-grid`):**
         - Base (`< 1024px`, cubriendo `375px` y `768px`): `display: grid; grid-template-columns: 1fr; gap: var(--space-6); align-items: stretch;`
         - Escritorio (`@media (min-width: 1024px)`): `grid-template-columns: repeat(3, 1fr); gap: var(--space-6); align-items: stretch;`
      3. **Tarjeta (`.project-card`):**
         - `display: flex; flex-direction: column; width: 100%; max-width: 100%; height: 100%; background-color: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 20px; padding: var(--space-6); text-align: left; overflow: hidden; transition: border-color 300ms ease;`
         - `.project-card:hover { border-color: var(--border-strong); }`
      4. **Imagen 16:10 y Hover (`.project-card__media`, `.project-card__img`):**
         - `.project-card__media`: `position: relative; width: 100%; aspect-ratio: 16 / 10; border-radius: 12px; overflow: hidden; background-color: var(--bg-visual); flex-shrink: 0;`
         - `.project-card__img`: `width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 300ms ease;`
         - `.project-card:hover .project-card__img`: `transform: scale(1.03);`
         - Bajo `@media (prefers-reduced-motion: reduce)`: `.project-card__img { transition: none; }` y `.project-card:hover .project-card__img { transform: none; }`.
      5. **Cuerpo (`.project-card__body`, `.project-card__category`, `.project-card__title`, `.project-card__desc`):**
         - `.project-card__body`: `display: flex; flex-direction: column; flex: 1; padding-top: var(--space-6);`
         - `.project-card__category`: `font-size: 0.75rem; font-weight: var(--font-semibold); letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-magenta); margin: 0 0 var(--space-2);`
         - `.project-card__title`: `font-size: 1.25rem; font-weight: var(--font-semibold); line-height: 1.3; color: var(--text-primary); margin: 0 0 var(--space-2);`
         - `.project-card__desc`: `font-size: var(--text-base); font-weight: var(--font-regular); line-height: 1.55; color: var(--text-secondary); margin: 0;`
    </action>
    <verify>
      <automated>grep -n "projects-grid" src/styles/main.css && grep -n "project-card__media" src/styles/main.css</automated>
    </verify>
    <done>Los estilos de `#proyectos` están integrados en `src/styles/main.css` con `repeat(3, 1fr)`, `align-items: stretch`, `16 / 10`, `overflow: hidden` y `scale(1.03)` en `:hover`.</done>
  </task>

  <task type="auto">
    <name>Task 4: Crear y ejecutar suite E2E Playwright test/hu-ekolabs-04.spec.js cubriendo los 4 escenarios Gherkin</name>
    <files>test/hu-ekolabs-04.spec.js</files>
    <action>
      Crear `test/hu-ekolabs-04.spec.js` validando los 4 escenarios Gherkin de `HU-EKOLabs-04` (y cero regresiones en los viewports configurados):
      1. **Escenario 1 (`>= 1024px`, probado en `1024x768` y `1440x900`):**
         - Verificar texto exacto de `"PORTAFOLIO & CASOS DE ÉXITO"`, `<h2>` `"Resultados diseñados con estrategia y código"`, subtítulo y las 3 tarjetas (`"SOFTWARE A MEDIDA · SAAS"` / `"Plataforma SaaS B2B"`, `"DESARROLLO WEB · E-COMMERCE"` / `"Comercio digital"`, `"APP MÓVIL · UX/UI"` / `"Aplicación de servicios"`).
         - Verificar `grid-template-columns` de 3 columnas iguales (`repeat(3, 1fr)` → 3 tracks de ancho equivalente en `getComputedStyle`), igual altura entre las 3 tarjetas, `text-align: left`, relación de aspecto `16:10` (`width / height ≈ 1.6`) en `.project-card__media`, e imágenes cargadas (`naturalWidth > 0`) con `alt` descriptivo no vacío.
      2. **Escenario 2 (`768x1024` y `375x812`):**
         - Verificar que `.projects-grid` pasa a 1 columna (`1fr` — los 3 `boundingBox().x` son iguales y cada tarjeta se apila verticalmente), `width <= 100%` del contenedor, separación vertical de `24px` (`card[i+1].y - (card[i].y + card[i].height) ≈ 24`), proporción `16:10` intacta en `.project-card__media`, y `document.documentElement.scrollWidth <= window.innerWidth`.
      3. **Escenario 3 (Caso de borde — texto > 3 líneas en escritorio `1440x900`):**
         - Inyectar una descripción extensa (6+ líneas) en la primera `.project-card__desc` mediante `page.evaluate`, y verificar que la altura de las 3 tarjetas crece de manera uniforme manteniendo `Math.abs(h1 - h2) <= 1` y `Math.abs(h2 - h3) <= 1`.
      4. **Escenario 4 (`:hover` en `1440x900`):**
         - Hacer `hover()` sobre cada `.project-card`, esperar la transición (`350ms`) y verificar que `.project-card__img` aplica `transform` equivalente a `scale(1.03)` (`matrix(1.03, 0, 0, 1.03, 0, 0)`), `transitionDuration` de `0.3s` (`300ms`), `overflow: hidden` en `.project-card__media` y `.project-card`, y que el bounding box de `.project-card__media` no se expande ni desborda la tarjeta.
      Ejecutar `npx playwright test test/hu-ekolabs-04.spec.js` y también `npx playwright test` completo para confirmar 0 regresiones.
    </action>
    <verify>
      <automated>npx playwright test test/hu-ekolabs-04.spec.js</automated>
    </verify>
    <done>Todos los escenarios de `test/hu-ekolabs-04.spec.js` y la suite completa de Playwright pasan sin errores.</done>
  </task>
</tasks>

<verification>
- `npx playwright test test/hu-ekolabs-04.spec.js` pasa en verde para todos los escenarios Gherkin y viewports (`375x812`, `768x1024`, `1024x768`, `1440x900`).
- `npx playwright test` completo pasa sin regresiones en fases anteriores.
- Los 3 assets WebP (`project-saas.webp`, `project-ecommerce.webp`, `project-mobile.webp`) existen en `src/assets/` con relación `16:10` y `alt` descriptivo.
</verification>

<success_criteria>
- La sección `#proyectos` cumple 100% con el contrato de UI, copywriting, responsividad (`1fr` / `repeat(3, 1fr)`), simetría de altura (`align-items: stretch`), relación `16:10` y transición `:hover` (`scale(1.03)`, `300ms ease`, `overflow: hidden`).
- Suite Playwright `test/hu-ekolabs-04.spec.js` en verde.
</success_criteria>

<output>
After completion, create `.planning/05-SUMMARY.md`
</output>
