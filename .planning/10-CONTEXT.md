# Contexto de Fase 10 — Auditoría de Imágenes y Verificación E2E (`v1.1`)

## Hallazgos de Auditoría en `src/assets/`
- `mockup-web.webp`, `mockup-mobile.webp` y `mockup-ux-layers.webp` (Bento Grid `#servicios`) corresponden correctamente a sus tarjetas y textos `alt`.
- `project-saas.webp` y `project-mobile.webp` en `#proyectos` eran visualmente casi idénticas (ambas 3 cuadrados isométricos apilados), rompiendo la diferenciación entre casos de estudio.
- `hero-3d.svg` usaba fondo sólido `#06060D` y acentos de `v1.0` (`#22D3EE`, `#D946EF`).

## Decisiones Bloqueadas

### 1. Casos de Estudio (`#proyectos`) alineados a lámina `07.2`
- **Card 1 — Plataforma SaaS B2B (`project-saas.webp`):** Recurso `Materia / capas` extraído de la lámina `07 / 09` (3 placas metálicas/cristal con esfera azul-violeta) y adaptado a relación `16:10` (`800×500`) sobre fondo `#111129`.
- **Card 2 — Comercio digital (`project-ecommerce.webp`):** Recurso `Materia / producto` extraído de la lámina `07 / 09` (cápsula de cristal vertical con órbita luminosa) y adaptado a `16:10` (`800×500`) sobre fondo `#111129`.
- **Card 3 — Aplicación de servicios (`project-mobile.svg` o `.webp`):** Recurso `Geometría / sistema` de la lámina `07 / 09` (tres planos superpuestos de `242 × 88 px`, radio `18`, borde `1 px`, fills al `12–15%`, desplazamiento `ΔX 24 / ΔY 38`) sobre fondo `#111129` en relación `16:10`.
- Actualizar los atributos `alt` en `src/index.html` para describir con precisión cada visual.

### 2. Visual del Hero (`src/assets/hero-3d.svg`)
- Actualizar fondo a `#111129` (sin corte brusco `#06060D`) y paleta interna del toroide 3D a `#84D8FF`, `#4568FF`, `#A189FF` y `#F278D6`.

### 3. Verificación E2E Final (`v1.1`)
- Validar que las 7 imágenes de la página cargan sin errores (`naturalWidth > 0`), con sus proporciones intactas, y ejecutar la suite completa de Playwright en `360x800`, `768x1024` y `1440x900`.
