# Contexto de Fase 9 — Paleta, Botones, Inputs y Cristal Esmerilado (`v1.1`)

## Decisiones Bloqueadas

### 1. Paleta de Colores (`01 / 09 Fundamentos`)
- **Canvas y fondos:**
  - `--bg-canvas: #17162F` (Fondo / base)
  - `--bg-deep: #111129` (Fondo / profundo — navegación e inputs)
  - `--bg-surface: #1C1C39` (Superficie — fallback y paneles base)
  - `--bg-glass: rgba(41, 33, 69, 0.87)` (`#292145` al 87% — cristal esmerilado)
- **Acentos y semántica:**
  - `--accent-blue: #4568FF` (Azul eléctrico — foco y enlaces)
  - `--accent-green: #74FBC1` (Verde eléctrico — éxito y validación)
  - `--accent-violet: #A189FF` (Violeta neón — capas y tecnología)
  - `--accent-magenta: #F278D6` (Rosado neón — acción principal)
  - `--accent-cyan: #84D8FF` (Cian — etiquetas y luz ambiental)
  - `--border-glass: #65729E` (Borde interior cristal esmerilado)
- **Textos:**
  - `--text-primary: #FAF3FF`
  - `--text-secondary: #B9B4D1`
  - `--text-aux: #A6AABB`
- **Pruebas E2E:** Actualizar las aserciones de color en `test/hu-ekolabs-02.spec.js` y `test/hu-ekolabs-05.spec.js` si cambian los valores exactos respecto a `v1.0`.

### 2. Cristal Esmerilado (`02.3 Receta de material`)
- Aplicar `background-color: var(--bg-glass)` (`rgba(41, 33, 69, 0.87)`), `backdrop-filter: blur(24px)`, borde `1px solid rgba(101, 114, 158, 0.55)` (`#65729E`) y sombra profunda (`0 20px 56px rgba(0, 0, 0, 0.44)`) en tarjetas Bento, tarjetas de Proyectos y contenedor de Formulario `#contacto`, manteniendo `#1C1C39` como fallback para navegadores sin `backdrop-filter`.

### 3. Botones (`02.1`) e Inputs (`02.2`)
- **Botones principales:**
  - Altura `54px` (`min-height: 54px`; `44px` en navbar compacto), `border-radius: 14px`, `padding-inline: 24px`.
  - `.btn--magenta`: degradado `linear-gradient(135deg, #EE6CD5 0%, #D258F7 100%)`, texto oscuro `#111129`, hover `#FAF3FF` + halo rosado 30%.
  - `.btn--cyan`: degradado `linear-gradient(135deg, #79D5EC 0%, #0EF2F6 100%)`, texto oscuro `#111129`, hover `#E1FDFB` + halo cian/rosado suave.
  - `.btn--dark` (secundario): fill `rgba(41, 33, 69, 0.87)`, borde `1px solid #65729E`, hover borde `#FAF3FF` + halo rosado 30%.
- **Inputs (`.form-control`):**
  - Altura `54px`, `border-radius: 10px`, `padding: 16px`, fondo `#111129`.
  - `:focus-visible`: borde `2px solid #4568FF` + halo `0 0 0 4px rgba(69, 104, 255, 0.25)`.
  - Error (`aria-invalid="true"`) y `:disabled` (contenido al 48%).
