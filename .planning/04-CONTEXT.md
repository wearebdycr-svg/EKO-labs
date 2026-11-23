# Fase 4 — Contexto y Especificación (HU-EKOLabs-03)

**Fase:** 4 — Metodología de Trabajo y Stack Tecnológico
**ID y Título:** `HU-EKOLabs-03: Metodología de Trabajo y Stack Tecnológico`
**Estado:** Decisiones cerradas (`/gsd-discuss-phase 4`)

## Decisiones Locked (`/gsd-discuss-phase 4`)

### 1. Íconos en las 9 Píldoras Tecnológicas
- Cada una de las 9 píldoras del stack (`Figma`, `React`, `Next.js`, `Node.js`, `TypeScript`, `Flutter`, `Python`, `AWS`, `OpenAI`) incluirá un **ícono SVG inline ligero (`16x16px`, `aria-hidden="true"`)** junto al nombre de la tecnología, sin dependencias externas.

### 2. Estilo Visual de Numerales y Columna Sticky (`>= 1024px`)
- En escritorio (`>= 1024px`), la sección `#proceso` usa layout de **2 columnas**: `40%` izquierda (`position: sticky; top: calc(var(--navbar-height-desktop) + 32px)` = `104px`, `align-self: start`) y `60%` derecha para la lista de 4 pasos.
- Los numerales `"01"`, `"02"`, `"03"`, `"04"` se mostrarán en **acento cian (`var(--accent-cyan)`, `#22D3EE`)** con tipografía tabular (`font-variant-numeric: tabular-nums`) y peso semibold.
- Los pasos estarán separados por líneas divisoras sutiles (`1px solid var(--border-subtle)`).

### 3. Comportamiento Responsivo de la Franja de Tecnologías
- **Escritorio (`>= 1024px`):** Las 9 píldoras se alinean en **una sola fila horizontal centrada** sin saltos de línea desordenados, ajustando padding y tamaño tipográfico compactos para que quepan holgadamente desde `1024px` en adelante (`flex-wrap: nowrap; justify-content: center`).
- **Tablet (`641px` – `1023px`):** Envoltorio centrado (`flex-wrap: wrap; justify-content: center; gap: 12px`).
- **Móvil (`<= 640px`, verificado en `360px`):** `display: flex; flex-wrap: wrap; justify-content: center; gap: 10px`, asegurando área táctil legible (`min-height` cómoda y padding adecuado) y **cero scroll horizontal** (`scrollWidth <= innerWidth`).

### 4. Copywriting Aprobado (Columna Izquierda, 4 Fases y Franja Inferior)
- **Columna Izquierda (Encabezado):**
  - Etiqueta superior: `"NUESTRO PROCESO"`
  - Titular (`<h2>`): `"De la idea al lanzamiento, sin improvisaciones."`
  - Párrafo descriptivo: `"Un marco de trabajo ágil y transparente diseñado para minimizar riesgos, validar rápido y entregar software listo para escalar."`
- **Columna Derecha (`<ol>` con 4 fases):**
  1. `"01"` — `"Descubrimiento & Estrategia"`: `"Analizamos tus objetivos de negocio, usuarios y requerimientos técnicos para definir un alcance claro, prioridades y hoja de ruta sin ambigüedades."`
  2. `"02"` — `"Prototipado UX/UI & Validación"`: `"Diseñamos flujos y prototipos visuales interactivos para validar la experiencia de usuario y las decisiones clave antes de escribir una línea de código."`
  3. `"03"` — `"Desarrollo & Arquitectura"`: `"Construimos con código limpio, arquitectura escalable, pruebas automatizadas e integraciones seguras bajo entregas iterativas y medibles."`
  4. `"04"` — `"Lanzamiento & Evolución"`: `"Desplegamos a producción con monitoreo continuo, métricas de rendimiento y soporte evolutivo para acompañar el crecimiento del producto."`
- **Franja Inferior (`<ul>`):**
  - Etiqueta: `"TECNOLOGÍAS CON LAS QUE CONSTRUIMOS"`
  - 9 píldoras oscuras (`--bg-surface` / borde sutil): `"Figma"`, `"React"`, `"Next.js"`, `"Node.js"`, `"TypeScript"`, `"Flutter"`, `"Python"`, `"AWS"`, `"OpenAI"`.

### 5. Accesibilidad, Semántica y Contraste
- **HTML semántico:** Lista ordenada (`<ol>`) para las 4 fases de trabajo y lista no ordenada (`<ul>`) para el stack tecnológico. Sin librerías de carrusel externas.
- **Contraste WCAG AA (`>= 4.5:1`):** Las descripciones de las 4 fases usarán color legible (`--text-secondary: #94A3B8` o superior sobre `#0B0B14` / `#131222`, que supera `6.9:1`–`7.5:1`), verificado en todos los viewports (`360px` a `1920px`).

## Criterios de Aceptación (Gherkin)
1. **Escenario 1 (Visualización inicial de metodología):** En `#proceso` con viewport `>= 1024px`, se muestra estructura de 2 columnas (`40%` izquierda sticky y `60%` derecha con pasos `01`–`04` separados por líneas divisoras sutiles).
2. **Escenario 2 (Visualización del carrusel/fila de tecnologías):** En `>= 1024px`, las 9 píldoras bajo `"TECNOLOGÍAS CON LAS QUE CONSTRUIMOS"` se alinean horizontalmente centradas sin saltar de línea de forma desordenada.
3. **Escenario 3 (Comportamiento en móvil `<= 640px`):** Las 9 píldoras se envuelven en múltiples filas centradas (`flex-wrap: wrap; justify-content: center; gap: 10px`) con área táctil legible y sin scroll horizontal.
4. **Escenario 4 (Lecturabilidad y contraste):** Entre `360px` y `1920px`, el contraste de los textos descriptivos de las 4 fases contra el fondo oscuro cumple WCAG AA (`>= 4.5:1`).
