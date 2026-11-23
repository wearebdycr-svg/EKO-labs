---
phase: 03-bento-grid-pilares
plan: 03
type: execute
wave: 1
depends_on:
  - 01-estructura-base-hero
  - 02-e2e-playwright
files_modified:
  - src/assets/mockup-web.webp
  - src/assets/mockup-mobile.webp
  - src/assets/mockup-ux-layers.webp
  - src/index.html
  - src/styles/main.css
  - src/scripts/main.js
  - test/serve.js
  - test/hu-ekolabs-02.spec.js
autonomous: true
requirements:
  - HU-EKOLabs-02-Escenario-1
  - HU-EKOLabs-02-Escenario-2
  - HU-EKOLabs-02-Escenario-3
  - HU-EKOLabs-02-Escenario-4
must_haves:
  truths:
    - "En escritorio (>= 1200px), #servicios muestra exactamente 5 tarjetas en 2 filas asimétricas (60%/40% arriba y 45%/30%/25% abajo) con gap: 20px usando CSS Grid nativo y grid-template-areas."
    - "En tablet (768px–1199px), el Bento Grid se reorganiza a 2 columnas (card1 ancha arriba, 02+03, 04+05) y en móvil (< 768px, 360px) en 1 columna (1fr) manteniendo el orden 01..05 sin recortar mockups ni generar scroll horizontal."
    - "Hacer clic en el botón '↗' de cualquier tarjeta (ej. 'Desarrollo Web Estratégico') desplaza suavemente hacia #contacto y preselecciona automáticamente el pilar correspondiente en #contact-type."
    - "Cada tarjeta resalta su borde con border-color: rgba(34, 211, 238, 0.5) en :hover y :focus-within, y cada botón '↗' tiene aria-label descriptivo (ej. 'Cotizar Desarrollo Web Estratégico')."
    - "Las 3 imágenes de mockup (src/assets/mockup-web.webp, src/assets/mockup-mobile.webp, src/assets/mockup-ux-layers.webp) están en formato WebP con loading='lazy' y se sirven con MIME image/webp."
  artifacts:
    - path: src/assets/mockup-web.webp
      provides: Mockup WebP dark-mode de laptop y móvil para Tarjeta 01
    - path: src/assets/mockup-mobile.webp
      provides: Mockup WebP dark-mode de smartphone UI para Tarjeta 02
    - path: src/assets/mockup-ux-layers.webp
      provides: Visual WebP dark-mode de capas 3D apiladas para Tarjeta 03
    - path: src/index.html
      provides: Sección #servicios con Bento Grid de 5 tarjetas y #contact-type actualizado con las 5 opciones
    - path: src/styles/main.css
      provides: Estilos de Bento Grid con grid-template-areas, proporciones exactas, etiquetas, botón circular '↗' y estados hover/focus-within
    - path: src/scripts/main.js
      provides: Lógica Vanilla JS initBentoGridCtas() para scroll suave a #contacto y preselección en #contact-type
    - path: test/serve.js
      provides: Soporte MIME '.webp': 'image/webp' en el servidor estático de pruebas
    - path: test/hu-ekolabs-02.spec.js
      provides: Suite E2E Playwright verificando los 4 escenarios Gherkin de HU-EKOLabs-02 en 360x800, 768x1024, 1280x800 y 1440x900
---

<objective>
Implementar la Fase 3 (`HU-EKOLabs-02: Bento Grid de Pilares Comerciales — Ecosistema Digital`) en `#servicios` y su conexión interactiva con `#contacto`, respetando las decisiones cerradas en [03-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/03-CONTEXT.md) y el contrato visual de [03-UI-SPEC.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/03-UI-SPEC.md), con verificación E2E completa en Playwright.
</objective>

<tasks>
  <task id="1" name="Generar mockups WebP dark-mode y habilitar MIME image/webp en test/serve.js">
    <action>
      1. Generar los 3 assets visuales dark-mode (`#0B0B14`, acentos `#22D3EE` y `#D946EF`) y guardarlos en formato `.webp` optimizado en:
         - `src/assets/mockup-web.webp` (laptop y móvil con interfaz dark dashboard)
         - `src/assets/mockup-mobile.webp` (smartphone con interfaz UI dark)
         - `src/assets/mockup-ux-layers.webp` (capas 3D translúcidas apiladas)
      2. Agregar `'.webp': 'image/webp'` al objeto `MIME_TYPES` en `test/serve.js`.
    </action>
    <verify>Verificar que los 3 archivos `.webp` existen, no están vacíos y su cabecera/formato es WebP válido.</verify>
  </task>

  <task id="2" name="Actualizar src/index.html con el Bento Grid de 5 tarjetas en #servicios y opción IA en #contacto">
    <action>
      1. Reemplazar el contenido de `<section id="servicios">` manteniendo `id="servicios"`:
         - Eyebrow: `SOLUCIONES`
         - `<h2>`: `El ecosistema digital de tu empresa, bajo un mismo techo`
         - Subtítulo: `Diseñamos, desarrollamos y escalamos productos digitales de alto impacto enfocándonos en resultados medibles.`
         - Contenedor `.bento-grid` con las 5 tarjetas (`article.bento-card.bento-card--1` a `--5`):
           - **01:** Badge `01 · WEB & E-COMMERCE`, Título `Desarrollo Web Estratégico`, descripción, etiquetas `Landing Pages`, `E-Commerce`, `Web Apps`, `<img src="./assets/mockup-web.webp" loading="lazy" decoding="async" ...>`, botón `<button type="button" class="bento-card__cta" data-project="Desarrollo Web Estratégico" aria-label="Cotizar Desarrollo Web Estratégico">↗</button>`.
           - **02:** Badge `02 · APPS MÓVILES`, Título `Aplicaciones Móviles`, descripción, `<img src="./assets/mockup-mobile.webp" loading="lazy" decoding="async" ...>`, botón `↗` (`aria-label="Cotizar Aplicaciones Móviles"`).
           - **03:** Badge `03 · DISEÑO & PRODUCTO`, Título `Consultoría UX/UI e Innovación`, descripción, `<img src="./assets/mockup-ux-layers.webp" loading="lazy" decoding="async" ...>`, botón `↗` (`aria-label="Cotizar Consultoría UX/UI e Innovación"`).
           - **04:** Badge `04 · INGENIERÍA`, Título `Software a Medida y Arquitectura`, descripción, etiquetas `APIs`, `Dashboards`, `Cloud`, botón `↗` (`aria-label="Cotizar Software a Medida y Arquitectura"`).
           - **05:** Badge `05 · AUTOMATIZACIÓN`, Título `Soluciones con IA`, descripción, etiquetas `Agentes IA`, `LLMs`, botón `↗` (`aria-label="Cotizar Soluciones con IA"`).
      2. En `<select id="contact-type" name="projectType">`, agregar `<option value="Soluciones con IA">Soluciones con IA</option>`.
    </action>
    <verify>Inspeccionar estructura HTML5 semántica, textos exactos, `loading="lazy"` y `aria-label` en los 5 botones.</verify>
  </task>

  <task id="3" name="Implementar estilos Bento Grid con grid-template-areas en src/styles/main.css y preselección en src/scripts/main.js">
    <action>
      1. En `src/styles/main.css`:
         - Definir `.bento-grid` con `display: grid; gap: 20px;`.
         - Móvil (`< 768px`): `grid-template-columns: 1fr; grid-template-areas: "card1" "card2" "card3" "card4" "card5";`.
         - Tablet (`@media (min-width: 768px)`): `grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-areas: "card1 card1" "card2 card3" "card4 card5";`.
         - Escritorio (`@media (min-width: 1200px)`): `grid-template-columns: 9fr 3fr 3fr 5fr; grid-template-areas: "card1 card1 card2 card2" "card3 card4 card4 card5";`.
         - Asignar `grid-area: card1`..`card5` a `.bento-card--1`..`.bento-card--5`.
         - Estilizar `.bento-card` (`border: 1px solid rgba(255, 255, 255, 0.08)`, `border-radius: 20px`, superficies dark-mode, `.bento-card:hover` y `.bento-card:focus-within` con `border-color: rgba(34, 211, 238, 0.5)`).
         - Estilizar `.bento-card__cta` (`44px x 44px`, circular, `:focus-visible` en `#22D3EE`), `.bento-tag` y `.bento-card__media img` (`max-width: 100%; height: auto; display: block; border-radius: 12px;`).
      2. En `src/scripts/main.js`:
         - Implementar `initBentoGridCtas()` que escuche clics en `.bento-card__cta[data-project]`, actualice `#contact-type` al valor de `data-project`, dispare evento `change` y haga scroll suave hacia `#contacto` (respetando `prefers-reduced-motion`).
    </action>
    <verify>Revisar sintaxis CSS/JS y confirmar que no se rompe ningún estilo existente de HU-EKOLabs-01.</verify>
  </task>

  <task id="4" name="Crear test/hu-ekolabs-02.spec.js y ejecutar toda la suite Playwright">
    <action>
      1. Crear `test/hu-ekolabs-02.spec.js` validando los 4 escenarios Gherkin:
         - **Escenario 1 (Escritorio >= 1200px):** 5 tarjetas visibles en 2 filas asimétricas (`60%/40%` y `45%/30%/25%` con tolerancia sub-pixel), `gap === 20px`, `display === 'grid'`, `grid-template-areas` activo.
         - **Escenario 2 (Interacción):** Clic en el botón `↗` de `"Desarrollo Web Estratégico"` desplaza a `#contacto` y preselecciona `"Desarrollo Web Estratégico"` en `#contact-type`.
         - **Escenario 3 (Móvil < 768px / 360x800):** 1 columna (`1fr`), orden numérico del `01` al `05`, cero desbordamiento horizontal y mockups sin recorte (`scrollWidth <= clientWidth` / dentro del viewport).
         - **Escenario 4 (Hover/Focus y Accesibilidad):** `border-color` cambia a `rgba(34, 211, 238, 0.5)` al enfocar por teclado (`Tab`) o hover, botones `↗` con `aria-label` descriptivo y `<img>` en `.webp` con `loading="lazy"`.
      2. Ejecutar `npx playwright test` para validar tanto `hu-ekolabs-01.spec.js` como `hu-ekolabs-02.spec.js` en todos los viewports.
    </action>
    <verify>`npx playwright test` finaliza con 0 fallos en todos los proyectos (`mobile-360`, `tablet-768`, `desktop-1440`).</verify>
  </task>
</tasks>
