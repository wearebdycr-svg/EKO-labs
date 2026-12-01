# Plan de Fase 9 — Paleta, Botones, Inputs y Cristal Esmerilado (`v1.1`)

**Requisitos cubiertos:** `UIKIT-01`, `UIKIT-02`, `UIKIT-03`  
**Contexto bloqueado:** [09-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/09-CONTEXT.md)  
**Objetivo:** Alinear los tokens de color, botones primarios/secundarios, estados de inputs y superficies de cristal esmerilado de `src/styles/main.css` con las láminas `01 / 09 Fundamentos` y `02 / 09 Componentes esenciales` de la guía de marca.

---

## Tareas

### Tarea 1: Actualizar tokens de color en `:root` (`src/styles/main.css`)
- **Archivo:** `src/styles/main.css`
- **Acción:**
  1. Actualizar variables de color en `:root` según `01 / 09 Fundamentos`:
     - `--bg-canvas: #17162F;`
     - `--bg-deep: #111129;`
     - `--bg-surface: #1C1C39;`
     - `--bg-visual: #111129;`
     - `--bg-glass: rgba(41, 33, 69, 0.87);`
     - `--border-subtle: rgba(101, 114, 158, 0.35);`
     - `--border-strong: rgba(101, 114, 158, 0.72);`
     - `--border-glass: #65729E;`
     - `--text-primary: #FAF3FF;`
     - `--text-secondary: #B9B4D1;`
     - `--text-aux: #A6AABB;`
     - `--accent-blue: #4568FF;`
     - `--accent-green: #74FBC1;`
     - `--accent-violet: #A189FF;`
     - `--accent-cyan: #84D8FF;`
     - `--accent-magenta: #F278D6;`
     - `--color-error: #F278D6;` (con borde/alerta accesible `#F87171` o `#F278D6` según contraste)
     - `--color-success: #74FBC1;`
  2. Actualizar `.site-header` y `.site-footer` para usar el fondo profundo `#111129` con transparencia + `backdrop-filter: blur(16px)`.

### Tarea 2: Alinear Botones (`02.1`) e Inputs (`02.2`) en `src/styles/main.css`
- **Archivo:** `src/styles/main.css`
- **Acción:**
  1. **Botones (`.btn`, `.btn--cyan`, `.btn--magenta`, `.btn--dark`):**
     - `.btn`: `min-height: 54px; padding: 14px 24px; border-radius: 14px;` (en `.nav-cta` y `.footer-cta` mantener `min-height: 44px; padding: 10px 20px;` para no ensanchar la barra de navegación).
     - `.btn--magenta`: `background: linear-gradient(135deg, #EE6CD5 0%, #D258F7 100%); color: #111129;` y en `:hover` borde `#FAF3FF` + `box-shadow: 0 0 24px rgba(242, 120, 214, 0.30);`.
     - `.btn--cyan`: `background: linear-gradient(135deg, #79D5EC 0%, #0EF2F6 100%); color: #111129;` y en `:hover` borde `#E1FDFB` + `box-shadow: 0 0 24px rgba(132, 216, 255, 0.30);`.
     - `.btn--dark`: `background-color: var(--bg-glass); color: #FAF3FF; border: 1px solid #65729E;` y en `:hover` borde `#FAF3FF` + `box-shadow: 0 0 24px rgba(242, 120, 214, 0.30);`.
     - `:focus-visible`: `outline: 2px solid var(--accent-blue); outline-offset: 2px; box-shadow: 0 0 0 4px rgba(69, 104, 255, 0.25);`.
  2. **Inputs (`.form-control`):**
     - `min-height: 54px; border-radius: 10px; padding: 14px 16px; background-color: var(--bg-deep); border: 1px solid var(--border-subtle); color: var(--text-primary);`
     - `.form-control:focus, .form-control:focus-visible`: `outline: none; border: 2px solid var(--accent-blue); box-shadow: 0 0 0 4px rgba(69, 104, 255, 0.25);`
     - `.form-control[aria-invalid="true"]`: `border-color: #F87171;` (o `#EF4444` si se prefiere rojo semántico de error) + mensaje claro.
     - `.form-control:disabled`: `opacity: 0.48; cursor: not-allowed;`.

### Tarea 3: Aplicar Receta de Cristal Esmerilado (`02.3`) en tarjetas
- **Archivo:** `src/styles/main.css`
- **Acción:**
  1. En `.bento-card`, `.project-card` y `.contact-card`:
     - Fallback sólido `background-color: var(--bg-surface);` (`#1C1C39`).
     - Con `@supports (backdrop-filter: blur(24px))` (o directo con fallback): `background-color: var(--bg-glass); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);`
     - Borde interior `1px solid rgba(101, 114, 158, 0.55)` (`#65729E`) y sombra `0 20px 56px rgba(0, 0, 0, 0.44)`.
     - En `.bento-card:hover, .bento-card:focus-within`: resaltar borde con `rgba(132, 216, 255, 0.6)` (`#84D8FF`) + halo azul/cian suave.

### Tarea 4: Actualizar aserciones E2E de `v1.0` y validar Fase 9 en Playwright
- **Archivos:** `test/hu-ekolabs-02.spec.js`, `test/hu-ekolabs-05.spec.js`, `test/hu-ekolabs-09-uikit.spec.js`
- **Acción:**
  1. Actualizar las aserciones de color exacto en `hu-ekolabs-02.spec.js` (hover borde `#84D8FF`) y verificar `hu-ekolabs-05.spec.js` (borde error `#EF4444` o nuevo token).
  2. Crear `test/hu-ekolabs-09-uikit.spec.js` para verificar:
     - `--bg-canvas` es `#17162F` (`rgb(23, 22, 47)`).
     - Botones `.btn--cyan` y `.btn--magenta` tienen `min-height >= 54px`, `border-radius: 14px` y degradado lineal.
     - Inputs `.form-control` tienen `min-height >= 54px`, `border-radius: 10px` y foco `#4568FF`.
     - Tarjetas Bento/Proyectos/Contacto aplican `backdrop-filter: blur(24px)`.
  3. Ejecutar `npx playwright test --reporter=list` en los 3 viewports y confirmar `0 failed`.

---

## Criterios de Aceptación (Must-Haves)
- [ ] Todos los tokens de color de `01 / 09 Fundamentos` están en `:root` y aplicados al sitio.
- [ ] Botones e inputs cumplen geometría y estados de `02 / 09 Componentes esenciales`.
- [ ] Tarjetas Bento, Proyectos y Formulario usan cristal esmerilado (`#292145` al 87%, `blur(24px)`, borde `#65729E`).
- [ ] Toda la suite Playwright pasa sin fallos (`0 failed`).
