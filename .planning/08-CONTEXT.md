# Contexto de Fase 8 — Logotipo Oficial, Favicon y Tipografía (`v1.1`)

## Decisiones Bloqueadas

### 1. Logotipo en Navbar y Footer
- **Formato:** Emblema circular del anillo luminoso (`src/assets/eko-emblem.png`, 36×36 px) acompañado del wordmark HTML (`<strong class="brand__eko">EKO</strong> <span class="brand__labs">Labs</span>`) estilizado con `Space Grotesk` (700) e `Inter` (400).
- **Motivo:** Mantiene nitidez vectorial en el texto, accesibilidad, SEO y compatibilidad total con las pruebas E2E (`hu-ekolabs-01.spec.js` y `hu-ekolabs-06.spec.js`).
- **Procesamiento:** El emblema se extrae de la imagen oficial subida (`media_1795474218963_9662470f.jpg`) eliminando el fondo oscuro con alfa suave para integrarse limpiamente sobre cualquier superficie dark.

### 2. Favicon
- **Estilo:** Anillo luminoso oficial sobre fondo oscuro `#17162F` con esquinas redondeadas (squircle/circle), asegurando que el brillo cian-magenta destaque tanto en pestañas de navegadores en modo claro como en modo oscuro.
- **Tamaños generados:** `favicon-32.png` (32×32), `favicon-64.png` (64×64) y `apple-touch-icon.png` (180×180).

### 3. Sistema Tipográfico (`01.2 Escala tipográfica`)
- **Carga:** Google Fonts con `preconnect` y `display=swap`:
  - `Space Grotesk` (600, 700) — Títulos (`h1`–`h6`, `.brand__eko`).
  - `Inter` (400, 500, 600) — Cuerpo (`body`, párrafos, controles, `.brand__labs`).
  - `IBM Plex Mono` (500) — Eyebrows, badges, categorías, números de paso y pills técnicas.
- **Escala:** Escala fluida equilibrada para el layout existente:
  - `H1` (`.hero__title`): `clamp(2.25rem, 4.5vw, 3.75rem)` (~36px–60px, line-height ~1.08).
  - `H2` (`.section__title`, `.closing-callout__title`): `clamp(1.75rem, 3vw, 2.75rem)` (~28px–44px).
  - `Body`: `16px` / `26px` (`1rem` / `1.625`).
  - `Mono / Etiquetas`: `12px` / `18px` (`0.75rem` / `1.5`), uppercase con tracking limpio.
