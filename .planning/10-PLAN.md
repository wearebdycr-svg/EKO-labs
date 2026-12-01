# Plan de Fase 10 — Auditoría de Imágenes y Verificación E2E (`v1.1`)

**Requisitos cubiertos:** `ASSET-01`, `ASSET-02`  
**Contexto bloqueado:** [10-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/10-CONTEXT.md)  
**Objetivo:** Reemplazar los visuales duplicados de `#proyectos` por los 3 recursos oficiales de la lámina `07 / 09 Iconografía y materia`, integrar `hero-3d.svg` con la paleta `v1.1`, y validar todas las imágenes y la suite E2E completa en Playwright.

---

## Tareas

### Tarea 1: Generar activos de `#proyectos` desde lámina `07.2`
- **Origen:** `/Users/Carlos.Valencia/.gemini/antigravity/brain/7349c1b3-5e46-4ca2-9d49-74f18d7c3ac4/.user_uploaded/media_1795474218982_5e9c164a.jpg`
- **Acción:**
  1. Con Python (`PIL`), recortar `Materia / capas` (tarjeta inferior izquierda de `07.2`) y componerlo centrado en un lienzo `800×500` (`16:10`) con fondo `#111129` y viñeta suave para eliminar cualquier borde visible → `src/assets/project-saas.webp`.
  2. Con Python (`PIL`), recortar `Materia / producto` (tarjeta inferior central de `07.2`) y componerlo centrado en `800×500` (`16:10`) sobre `#111129` con viñeta suave → `src/assets/project-ecommerce.webp`.
  3. Crear `src/assets/project-mobile.svg` (`viewBox="0 0 800 500"`, `800×500`) con `Geometría / sistema` de `07.2` (3 planos superpuestos con radio `18`, borde `1 px`, fills al `12–15%`, desplazamiento proporcional `ΔX 24 / ΔY 38`, luz azul-violeta `#4568FF` / `#84D8FF` / `#A189FF` sobre `#111129`).
- **Verificación:** Inspeccionar visualmente los 3 archivos con `read_file` para confirmar nitidez, contraste y ausencia de recortes o bordes duros.

### Tarea 2: Alinear `src/assets/hero-3d.svg` con paleta `v1.1`
- **Archivo:** `src/assets/hero-3d.svg`
- **Acción:** Reemplazar `#06060D` por `#111129` (y `#17162F` en borde radial) y actualizar los acentos a `#84D8FF`, `#4568FF`, `#A189FF`, `#F278D6` y `#FAF3FF` manteniendo intacto el `viewBox="0 0 520 420"`.

### Tarea 3: Actualizar referencias y `alt` en `src/index.html`
- **Archivo:** `src/index.html`
- **Acción:**
  1. En Card 3 de `#proyectos` (`Aplicación de servicios`), actualizar `src="assets/project-mobile.webp"` a `src="assets/project-mobile.svg"`.
  2. Actualizar los atributos `alt` de las 3 tarjetas de `#proyectos` para describir con precisión `Materia / capas`, `Materia / producto` y `Geometría / sistema`.

### Tarea 4: Verificación E2E (`test/hu-ekolabs-10-assets.spec.js` + suite completa)
- **Archivo:** `test/hu-ekolabs-10-assets.spec.js`
- **Acción:**
  1. Verificar que todas las etiquetas `<img>` visibles de la página cargan (`complete === true` y `naturalWidth > 0`).
  2. Verificar que las 3 tarjetas de `#proyectos` usan rutas `src` distintas y mantienen relación `16:10`.
  3. Ejecutar `npx playwright test --reporter=list` en `mobile-360`, `tablet-768` y `desktop-1440` y confirmar `0 failed`.

---

## Criterios de Aceptación (Must-Haves)
- [ ] Las 3 tarjetas de `#proyectos` muestran 3 visuales únicos y fieles a `07.2` (`Materia / capas`, `Materia / producto`, `Geometría / sistema`).
- [ ] `hero-3d.svg` está integrado cromáticamente con `#111129` / `#17162F` y acentos `v1.1`.
- [ ] Todas las imágenes cargan con `naturalWidth > 0` y toda la suite Playwright pasa sin fallos (`0 failed`).
