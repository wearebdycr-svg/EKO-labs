---
phase: 04-metodologia-stack
plan: 04
type: execute
wave: 1
depends_on:
  - 01-estructura-base-hero
  - 02-e2e-playwright
  - 03-bento-grid-pilares
files_modified:
  - src/index.html
  - src/styles/main.css
  - test/hu-ekolabs-03.spec.js
autonomous: true
requirements:
  - HU-EKOLabs-03-Escenario-1
  - HU-EKOLabs-03-Escenario-2
  - HU-EKOLabs-03-Escenario-3
  - HU-EKOLabs-03-Escenario-4
must_haves:
  truths:
    - "En escritorio (>= 1024px), #proceso presenta un layout de 2 columnas (40% izquierda sticky con top: calc(var(--navbar-height-desktop) + 32px) y 60% derecha con <ol> de pasos 01–04 separados por líneas divisoras sutiles)."
    - "En escritorio (>= 1024px), las 9 píldoras bajo 'TECNOLOGÍAS CON LAS QUE CONSTRUIMOS' dentro de <ul> se alinean en una sola fila horizontal centrada (flex-wrap: nowrap; justify-content: center) sin saltar de línea."
    - "En móvil (<= 640px, verificado en 360x800 y 640x800), .tech-list aplica flex-wrap: wrap; justify-content: center; gap: 10px con área táctil legible (min-height >= 40px) y cero scroll horizontal (scrollWidth <= innerWidth)."
    - "Entre 360px y 1920px, los textos descriptivos de las 4 fases sobre fondo oscuro (#0B0B14) cumplen contraste WCAG AA (>= 4.5:1) usando --text-secondary (#94A3B8)."
    - "Cada una de las 9 píldoras incluye un SVG inline ligero (16x16, aria-hidden='true') sin dependencias ni librerías de carrusel externas."
  artifacts:
    - path: src/index.html
      provides: Sección #proceso semántica con <ol class="process-list"> (4 fases) y <ul class="tech-list"> (9 píldoras con SVGs inline 16x16)
    - path: src/styles/main.css
      provides: Estilos responsivos de .process-layout (40fr 60fr sticky >=1024px), .process-step, .tech-strip, .tech-list y .tech-pill
    - path: test/hu-ekolabs-03.spec.js
      provides: Suite E2E Playwright cubriendo los 4 escenarios Gherkin y contraste WCAG AA en 360x800, 640x800, 768x1024, 1024x768, 1440x900 y 1920x1080
  key_links:
    - from: src/index.html
      to: src/styles/main.css
      via: "Clases .process-layout, .process-intro, .process-list, .process-step, .tech-strip, .tech-list y .tech-pill en #proceso"
    - from: test/hu-ekolabs-03.spec.js
      to: src/index.html
      via: "Selectores #proceso, #proceso-title, .process-intro, .process-list > .process-step y .tech-list > .tech-pill"
---

<objective>
Implementar la Fase 4 (`HU-EKOLabs-03: Metodología de Trabajo y Stack Tecnológico`) en `#proceso`, respetando las decisiones cerradas en [04-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/04-CONTEXT.md) y el contrato visual aprobado en [04-UI-SPEC.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/04-UI-SPEC.md), con verificación E2E completa en Playwright sin librerías externas.
</objective>

<execution_context>
@~/.gemini/antigravity/gsd-core/workflows/execute-plan.md
@~/.gemini/antigravity/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/ROADMAP.md
@.planning/04-CONTEXT.md
@.planning/04-UI-SPEC.md
@src/index.html
@src/styles/main.css
@test/hu-ekolabs-02.spec.js
</context>

<tasks>
  <task type="auto">
    <name>Task 1: Actualizar src/index.html con la sección #proceso semántica (4 fases en &lt;ol&gt; y 9 píldoras en &lt;ul&gt;)</name>
    <files>src/index.html</files>
    <action>
      Reemplazar el bloque actual de `<section id="proceso" class="section">` (líneas 255–279) manteniendo `id="proceso"` y agregando `aria-labelledby="proceso-title"`, sin librerías de carrusel ni dependencias externas:
      1. **Columna Izquierda (`.process-intro` dentro de `.process-layout`):**
         - Eyebrow `<p class="process-intro__eyebrow">`: `NUESTRO PROCESO`
         - Titular `<h2 id="proceso-title" class="process-intro__title">`: `De la idea al lanzamiento, sin improvisaciones.`
         - Párrafo `<p class="process-intro__desc">`: `Un marco de trabajo ágil y transparente diseñado para minimizar riesgos, validar rápido y entregar software listo para escalar.`
      2. **Columna Derecha (`<ol class="process-list">` con 4 `<li class="process-step">`):**
         - Cada `<li>` contiene `<span class="process-step__num">` (`01`..`04`), `<div class="process-step__body">` con `<h3 class="process-step__title">` y `<p class="process-step__desc">`, y `<span class="process-step__arrow" aria-hidden="true">↗</span>`:
         - `01` — `Descubrimiento & Estrategia`: `Analizamos tus objetivos de negocio, usuarios y requerimientos técnicos para definir un alcance claro, prioridades y hoja de ruta sin ambigüedades.`
         - `02` — `Prototipado UX/UI & Validación`: `Diseñamos flujos y prototipos visuales interactivos para validar la experiencia de usuario y las decisiones clave antes de escribir una línea de código.`
         - `03` — `Desarrollo & Arquitectura`: `Construimos con código limpio, arquitectura escalable, pruebas automatizadas e integraciones seguras bajo entregas iterativas y medibles.`
         - `04` — `Lanzamiento & Evolución`: `Desplegamos a producción con monitoreo continuo, métricas de rendimiento y soporte evolutivo para acompañar el crecimiento del producto.`
      3. **Franja Inferior (`.tech-strip` dentro de `.container`):**
         - Etiqueta `<p class="tech-strip__label">`: `TECNOLOGÍAS CON LAS QUE CONSTRUIMOS`
         - Lista `<ul class="tech-list">` con 9 `<li class="tech-pill">`, cada una con un `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">` inline ligero (trazos vectoriales minimalistas con `currentColor` o acentos del sistema) seguido de `<span>Nombre</span>` para: `Figma`, `React`, `Next.js`, `Node.js`, `TypeScript`, `Flutter`, `Python`, `AWS`, `OpenAI`.
    </action>
    <verify>
      <automated>node -e "const fs=require('fs'),h=fs.readFileSync('src/index.html','utf8'),s=h.slice(h.indexOf('<section id=\"proceso\"'),h.indexOf('<section id=\"nosotros\"')); if(!s.includes('<ol class=\"process-list\">')||!s.includes('<ul class=\"tech-list\">')||(s.match(/class=\"process-step\"/g)||[]).length!==4||(s.match(/class=\"tech-pill\"/g)||[]).length!==9||(s.match(/width=\"16\" height=\"16\"/g)||[]).length!==9) process.exit(1); console.log('OK');"</automated>
    </verify>
    <done>El bloque `#proceso` en `src/index.html` contiene exactamente 4 pasos en `<ol class="process-list">`, 9 píldoras en `<ul class="tech-list">` con SVGs inline `16x16` `aria-hidden="true"`, y el copywriting exacto de `04-CONTEXT.md`.</done>
  </task>

  <task type="auto">
    <name>Task 2: Implementar estilos responsivos de #proceso y .tech-strip en src/styles/main.css</name>
    <files>src/styles/main.css</files>
    <action>
      Agregar los estilos de la sección `#proceso` en `src/styles/main.css` usando exclusivamente los tokens existentes de `:root`, escala de espaciado de 8 puntos (`--space-1` a `--space-16`), **4 tamaños tipográficos** (`--text-sm`, `--text-base`, `1.25rem`, `clamp(1.875rem, 3.2vw, 2.75rem)`) y **2 pesos** (`--font-regular: 400`, `--font-semibold: 600`):
      1. **Layout de 2 columnas (`.process-layout`):**
         - Base móvil/tablet (`< 1024px`): `display: grid; grid-template-columns: 1fr; gap: var(--space-8);` (`32px`), `.process-intro { position: static; }`.
         - Escritorio (`@media (min-width: 1024px)`): `grid-template-columns: 40fr 60fr; gap: var(--space-12); align-items: start;`, y `.process-intro { position: sticky; top: calc(var(--navbar-height-desktop) + var(--space-8)); align-self: start; }` (`104px`).
      2. **Columna Izquierda y Derecha:**
         - `.process-intro__eyebrow`: `var(--text-sm)`, `var(--font-semibold)`, `letter-spacing: 0.1em`, `text-transform: uppercase`, `color: var(--accent-cyan)`.
         - `.process-intro__title`: `clamp(1.875rem, 3.2vw, 2.75rem)`, `line-height: 1.15`, `var(--font-semibold)`, `color: var(--text-primary)`.
         - `.process-intro__desc`: `var(--text-base)`, `var(--font-regular)`, `color: var(--text-secondary)` (`#94A3B8`, contraste ~7.5:1 sobre `#0B0B14`), `max-width: 42ch`.
         - `.process-list`: `list-style: none; margin: 0; padding: 0;`.
         - `.process-step`: `display: grid; grid-template-columns: auto 1fr auto; gap: var(--space-4) var(--space-6); align-items: start; padding: var(--space-6) 0; border-top: 1px solid var(--border-subtle);`, con `.process-step:last-child { border-bottom: 1px solid var(--border-subtle); }`.
         - `.process-step__num`: `font-variant-numeric: tabular-nums; font-size: var(--text-sm); font-weight: var(--font-semibold); color: var(--accent-cyan); padding-top: var(--space-1);`.
         - `.process-step__title`: `font-size: 1.25rem; font-weight: var(--font-semibold); line-height: 1.3; color: var(--text-primary); margin: 0 0 var(--space-2);`.
         - `.process-step__desc`: `font-size: var(--text-base); font-weight: var(--font-regular); line-height: 1.55; color: var(--text-secondary); margin: 0;`.
         - `.process-step__arrow`: `color: var(--text-secondary); font-size: var(--text-base); font-weight: var(--font-regular);`.
      3. **Franja Inferior (`.tech-strip`, `.tech-list`, `.tech-pill`):**
         - `.tech-strip`: `margin-top: var(--space-16); padding-block: var(--space-8); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);`.
         - `.tech-strip__label`: `text-align: center; font-size: var(--text-sm); font-weight: var(--font-semibold); letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-secondary); margin: 0 0 var(--space-6);`.
         - `.tech-list` móvil (`<= 640px` y base): `list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px;` (excepción explícita del Escenario 3 Gherkin).
         - `.tech-list` tablet (`@media (min-width: 641px)`): `gap: var(--space-4);` (`16px`).
         - `.tech-list` escritorio (`@media (min-width: 1024px)`): `flex-wrap: nowrap; justify-content: center; align-items: center; gap: var(--space-2);` (`8px`).
         - `.tech-pill`: `display: inline-flex; align-items: center; gap: var(--space-2); min-height: 40px; padding: var(--space-2) var(--space-4); background-color: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 9999px; color: var(--text-primary); font-size: var(--text-sm); font-weight: var(--font-regular); white-space: nowrap; transition: border-color 0.2s ease, transform 0.2s ease;`, con hover `border-color: var(--border-strong);`. En `@media (min-width: 1024px)` y `<= 1199px`, asegurar padding compacto (`padding: var(--space-2) 12px;` o `var(--space-2) var(--space-4)`) verificando que las 9 píldoras quepan en una sola línea dentro de `1024px` sin desbordar el `.container`.
    </action>
    <verify>
      <automated>node -e "const fs=require('fs'),c=fs.readFileSync('src/styles/main.css','utf8'); for(const k of ['.process-layout','.process-intro','.process-step','.tech-strip','.tech-list','.tech-pill','40fr 60fr','gap: 10px','flex-wrap: nowrap']) if(!c.includes(k)){console.error('Missing',k);process.exit(1);} console.log('OK');"</automated>
    </verify>
    <done>`src/styles/main.css` implementa el layout sticky 40%/60% desde `1024px`, las líneas divisoras sutiles, la fila horizontal centrada de 9 píldoras en `>= 1024px`, el wrapping con `gap: 10px` en `<= 640px` y la paleta con contraste WCAG AA.</done>
  </task>

  <task type="auto">
    <name>Task 3: Crear test/hu-ekolabs-03.spec.js y ejecutar suite E2E + regresión</name>
    <files>test/hu-ekolabs-03.spec.js</files>
    <action>
      Crear `test/hu-ekolabs-03.spec.js` siguiendo las convenciones de `test/hu-ekolabs-02.spec.js` (CommonJS `'use strict'`, `@playwright/test`, evaluación de estilos computados y bounding boxes) cubriendo los 4 escenarios Gherkin en los 6 viewports solicitados (`360x800`, `640x800`, `768x1024`, `1024x768`, `1440x900`, `1920x1080`), usando `page.setViewportSize` cuando el viewport no coincida directamente con los 3 proyectos de `playwright.config.js`:
      1. **Escenario 1 — Escritorio (`>= 1024px`: `1024x768`, `1440x900`, `1920x1080`):**
         - Verificar `<ol class="process-list">` con exactamente 4 pasos (`01` a `04`) y títulos/descripciones esperados.
         - Verificar que `.process-layout` tiene 2 columnas en proporción ~40% / ~60% (intro a la izquierda, lista a la derecha, misma altura superior aproximada).
         - Verificar que `.process-intro` tiene `position: sticky` y `top: 104px`, y que cada `.process-step` posee `border-top-width: 1px` visible (divisor sutil).
      2. **Escenario 2 — Escritorio (`>= 1024px`: `1024x768`, `1440x900`, `1920x1080`):**
         - Verificar etiqueta `"TECNOLOGÍAS CON LAS QUE CONSTRUIMOS"` y `<ul class="tech-list">` con 9 `.tech-pill` (`Figma`, `React`, `Next.js`, `Node.js`, `TypeScript`, `Flutter`, `Python`, `AWS`, `OpenAI`), cada una con `svg[aria-hidden="true"]` de `16x16`.
         - Verificar `flexWrap === 'nowrap'`, `justifyContent === 'center'` y que las 9 píldoras comparten la misma coordenada `y` (una sola fila horizontal sin saltos de línea ni desbordamiento horizontal).
      3. **Escenario 3 — Móvil (`<= 640px`: `360x800` y `640x800`) y Tablet (`768x1024`):**
         - En `360x800` y `640x800`: verificar `display: flex`, `flexWrap: wrap`, `justifyContent: center`, `gap: 10px`, múltiples filas (`y` distinta entre la primera y última píldora), altura táctil legible (`box.height >= 40`) y cero scroll horizontal (`document.documentElement.scrollWidth <= window.innerWidth`).
         - En `768x1024`: verificar apilamiento en 1 columna de `.process-layout` y wrapping centrado de `.tech-list` sin scroll horizontal.
      4. **Escenario 4 — Contraste WCAG AA (`>= 4.5:1`) en `360x800`, `640x800`, `768x1024`, `1024x768`, `1440x900`, `1920x1080`:**
         - Calcular en `page.evaluate` la luminancia relativa WCAG 2.1 (`0.2126*R + 0.7152*G + 0.0722*B` con linealización sRGB) del color computado de `.process-step__desc` frente al color de fondo efectivo (`#0B0B14`) en las 4 fases, exigiendo ratio `>= 4.5`.
      5. Ejecutar `npx playwright test test/hu-ekolabs-03.spec.js` y luego `npx playwright test` (regresión completa con `hu-ekolabs-01.spec.js` y `hu-ekolabs-02.spec.js`).
    </action>
    <verify>
      <automated>npx playwright test test/hu-ekolabs-03.spec.js && npx playwright test</automated>
    </verify>
    <done>Todos los tests de `test/hu-ekolabs-03.spec.js` y la suite completa de regresión (`hu-ekolabs-01`, `hu-ekolabs-02`, `hu-ekolabs-03`) pasan con 0 fallos.</done>
  </task>
</tasks>

<threat_model>
## Trust Boundaries

| Boundary | Description |
|----------|-------------|
| Static HTML / Inline SVG → Browser DOM | Contenido estático controlado en `src/index.html`; sin entrada de usuario ni scripts externos en `#proceso`. |

## STRIDE Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation Plan |
|-----------|----------|-----------|----------|-------------|-----------------|
| T-04-01 | Tampering | `src/index.html` (`<svg>` inline en `.tech-pill`) | low | mitigate | Usar únicamente SVGs estáticos inline `16x16` con `aria-hidden="true"` sin `<script>` ni `href` externos; cero librerías de carrusel externas. |
| T-04-02 | Information Disclosure | `test/hu-ekolabs-03.spec.js` | low | accept | Pruebas ejecutadas localmente contra `test/serve.js` (`127.0.0.1:4173`) sin credenciales ni datos sensibles. |
</threat_model>

<verification>
1. Ejecutar pruebas específicas de Fase 4: `npx playwright test test/hu-ekolabs-03.spec.js`
2. Ejecutar regresión completa del sitio: `npx playwright test`
</verification>

<success_criteria>
- `#proceso` en `src/index.html` usa `<ol>` para las 4 fases y `<ul>` para las 9 píldoras con SVG inline `16x16` `aria-hidden="true"`, sin librerías externas.
- `src/styles/main.css` implementa el layout 40%/60% sticky en `>= 1024px`, fila horizontal centrada de 9 píldoras en `>= 1024px`, `flex-wrap: wrap; justify-content: center; gap: 10px` en `<= 640px`, 4 tamaños / 2 pesos tipográficos, escala de 8 puntos y contraste WCAG AA `>= 4.5:1`.
- `npx playwright test test/hu-ekolabs-03.spec.js` y `npx playwright test` finalizan con 0 fallos en todos los viewports.
</success_criteria>

<output>
Crear `.planning/04-PHASE-SUMMARY.md` o reporte de ejecución al completar la fase.
</output>
