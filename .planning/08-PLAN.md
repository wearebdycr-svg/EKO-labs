# Plan de Fase 8 — Logotipo Oficial, Favicon y Tipografía (`v1.1`)

**Requisitos cubiertos:** `BRAND-01`, `BRAND-02`, `BRAND-03`  
**Objetivo:** Reemplazar el emblema SVG provisional por el logotipo oficial de EKO Labs, generar e integrar el favicon oficial desde el anillo luminoso, y aplicar la jerarquía tipográfica de la guía de marca (`Space Grotesk`, `Inter`, `IBM Plex Mono`).

---

## Tareas

### Tarea 1: Procesar el logotipo oficial y generar favicons (`src/assets/`)
- **Origen:** `/Users/Carlos.Valencia/.gemini/antigravity/brain/7349c1b3-5e46-4ca2-9d49-74f18d7c3ac4/.user_uploaded/media_1795474218963_9662470f.jpg`
- **Acción:** Ejecutar un script en Python (`PIL`) para:
  1. Recortar el anillo luminoso izquierdo y remover el fondo oscuro uniforme mediante máscara de alfa suave basada en luminancia/distancia cromática respecto al fondo (`~#18182C`), generando `src/assets/eko-emblem.png` (128×128 px, fondo transparente, bordes limpios sin halo grisáceo).
  2. Generar a partir del emblema recortado (sobre fondo `#17162F` con esquinas redondeadas para que el brillo destaque en navegadores claros y oscuros):
     - `src/assets/favicon-32.png` (32×32 px)
     - `src/assets/favicon-64.png` (64×64 px)
     - `src/assets/apple-touch-icon.png` (180×180 px)
  3. Guardar `src/assets/eko-logo-full.webp` (logotipo horizontal completo recortado con transparencia) como activo de marca.
- **Verificación:** Inspeccionar visualmente los PNG generados con `read_file` para confirmar que el anillo y las partículas se ven nítidos y sin recortes ni artefactos de fondo.

### Tarea 2: Integrar Favicon, Google Fonts y Logotipo en `src/index.html`
- **Archivo:** `src/index.html`
- **Acción:**
  1. En `<head>`: añadir `preconnect` a `https://fonts.googleapis.com` y `https://fonts.gstatic.com` (`crossorigin`), y cargar:
     `Space Grotesk` (600, 700), `Inter` (400, 500, 600) e `IBM Plex Mono` (500) con `display=swap`.
  2. En `<head>`: añadir etiquetas `<link rel="icon">` para `favicon-32.png`, `favicon-64.png` y `<link rel="apple-touch-icon">` para `apple-touch-icon.png`.
  3. En `<header>` (`.brand`) y `<footer>` (`.footer-brand`): reemplazar los `<svg class="brand__emblem">` provisionales por:
     ```html
     <img class="brand__emblem" src="./assets/eko-emblem.png" alt="" width="36" height="36" decoding="async" />
     ```
     manteniendo `<span class="brand__wordmark"><strong class="brand__eko">EKO</strong> <span class="brand__labs">Labs</span></span>` para preservar accesibilidad y compatibilidad con los selectores de `hu-ekolabs-01.spec.js` y `hu-ekolabs-06.spec.js`.

### Tarea 3: Aplicar sistema tipográfico y ajuste visual de `.brand` en `src/styles/main.css`
- **Archivo:** `src/styles/main.css`
- **Acción:**
  1. En `:root`, definir:
     - `--font-display: "Space Grotesk", system-ui, -apple-system, sans-serif;`
     - `--font-sans: "Inter", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;`
     - `--font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace;`
     - `--font-bold: 700;`
  2. Aplicar `--font-display` (`font-weight: var(--font-bold)`) a `h1, h2, h3, h4, h5, h6` y títulos principales (`.hero__title`, `.section__title`, `.bento-card__title`, `.project-card__title`, `.closing-callout__title`, `.brand__eko`).
  3. Aplicar `--font-sans` a `body`, `.brand__labs`, párrafos y controles de formulario.
  4. Aplicar `--font-mono` (`font-weight: 500`) a etiquetas, eyebrows, badges y metadatos (`.hero__eyebrow`, `.section__eyebrow`, `.bento-card__badge`, `.bento-tag`, `.process-intro__eyebrow`, `.process-step__num`, `.stack-pill`, `.projects-eyebrow`, `.project-card__category`, `.closing-callout__eyebrow`).
  5. Ajustar `.brand__emblem` (`width: 36px; height: 36px; object-fit: contain;`) y `.brand__wordmark` (`font-family: var(--font-display);`) manteniendo alineación en móvil y desktop.

### Tarea 4: Verificación automatizada con Playwright
- **Archivo:** `test/hu-ekolabs-08-brand.spec.js` (y regresión completa `npx playwright test`)
- **Acción:**
  1. Verificar que `<link rel="icon">` existe y los archivos de favicon responden `200 OK`.
  2. Verificar que `.brand__emblem` en navbar y footer es `<img>` con `complete === true` y `naturalWidth > 0`.
  3. Verificar que `getComputedStyle(h1).fontFamily` incluye `Space Grotesk`, `body` incluye `Inter` y `.hero__eyebrow` incluye `IBM Plex Mono`.
  4. Ejecutar toda la suite Playwright (`360x800`, `768x1024`, `1440x900`) y confirmar `0 failed`.

---

## Criterios de Aceptación (Must-Haves)
- [ ] El logotipo provisional SVG ya no aparece en `src/index.html`; en su lugar se renderiza el emblema oficial de EKO Labs.
- [ ] El favicon oficial está configurado en `<head>` y carga correctamente sin 404.
- [ ] `Space Grotesk`, `Inter` e `IBM Plex Mono` están integradas y aplicadas según la guía de marca.
- [ ] Toda la suite de Playwright (`test/hu-ekolabs-01.spec.js` – `06.spec.js` y `08-brand.spec.js`) pasa sin fallos.
