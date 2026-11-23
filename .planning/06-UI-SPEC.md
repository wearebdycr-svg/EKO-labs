---
phase: 6
name: Formulario de Captación y Briefing de Proyecto (HU-EKOLabs-05)
status: approved
reviewed_at: 2026-11-23T16:48:00Z
design_system: none
created: 2026-11-23
reference_visual: media_1795470445762_d9b4be1b.jpg
---

# UI-SPEC: Phase 6 — Formulario de Captación y Briefing de Proyecto (`#contacto`)

## 1. Design System & Stack

- **Tool:** `none` (HTML5 semántico, CSS Grid/Flexbox nativo, CSS Custom Properties existentes en `src/styles/main.css`, Vanilla JS + Constraint Validation API)
- **External Dependencies:** Ninguna. Cero librerías externas de formularios o validación.
- **Files Covered:**
  - `src/index.html` (actualización de la sección `#contacto` con layout de 2 columnas y los 6 campos de `HU-EKOLabs-05`)
  - `src/styles/main.css` (estilos de `.contact-layout`, `.contact-intro`, `.contact-card`, `.contact-card__header`, `.contact-card__accent`, `.form-row--2col`, `.form-field`, `.form-error`, `.form-hint`, `.form-legal`, `.form-status` y media queries `< 768px` / `>= 1024px`)
  - `src/scripts/main.js` (validación síncrona en cliente, alerta `maxlength="1000"`, envío `fetch` `POST` JSON a `data-endpoint="/api/contact"`, protección anti-doble clic y estados de UI)
  - `test/hu-ekolabs-05.spec.js` (suite E2E Playwright para los 4 escenarios Gherkin y responsividad móvil)

---

## 2. Layout & Breakpoint Contract

- **Container:** `.container` (`max-width: 1200px`, centrado con `margin-inline: auto`, padding lateral `--space-4` en móvil y `--space-6` en tablet/escritorio).
- **Section Spacing:** Hereda `.section` de `src/styles/main.css` (`--space-8` / `32px` vertical en `< 1024px`; `--space-16` / `64px` vertical en `>= 1024px`).
- **Spacing Scale:** Escala de 8 puntos de `:root` (`--space-1: 4px`, `--space-2: 8px`, `--space-4: 16px`, `--space-6: 24px`, `--space-8: 32px`, `--space-12: 48px`, `--space-16: 64px`).

### Breakpoints de la Sección `#contacto`

1. **Móvil (`< 768px`, verificado en `360x800` y `375x812`):**
   - `.contact-layout`: `display: grid; grid-template-columns: 1fr; gap: var(--space-8);`
   - `.form-row--2col` (Fila 1: Nombre/Correo y Fila 2: Tipo/Presupuesto): `display: grid; grid-template-columns: 1fr; gap: var(--space-4);`
   - `.form-control` (`input`, `select`, `textarea`): `font-size: 1rem;` (`16px`, cumpliendo `>= 16px` para evitar el zoom automático en iOS Safari).
   - Sin desbordamiento horizontal (`scrollWidth <= innerWidth`).

2. **Tablet (`768px` – `1023px`, verificado en `768x1024`):**
   - `.contact-layout`: `display: grid; grid-template-columns: 1fr; gap: var(--space-8);`
   - `.form-row--2col`: `display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-4);`

3. **Escritorio (`>= 1024px`, verificado en `1024x768` y `1440x900`):**
   - `.contact-layout`:
     ```css
     display: grid;
     grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
     gap: var(--space-12); /* 48px */
     align-items: start;
     ```
   - Columna izquierda (`.contact-intro`): alineada a la izquierda con `max-width: 440px`.
   - Columna derecha (`.contact-card`): `width: 100%; max-width: 100%;` ocupando toda la pista derecha (`~1.15fr`).
   - `.form-row--2col`: `display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-4);`

---

## 3. Color & Contrast Contract (WCAG AA >= 4.5:1)

Tokens heredados y extendidos en `src/styles/main.css`:

| Elemento | Token / Valor | Fondo | Contraste Estimado | Cumplimiento |
|---|---|---|---|---|
| Fondo sección `#contacto` | `--bg-canvas` (`#0B0B14`) | — | — | Base |
| Titular `<h2>` (Col. Izq.) | `--text-primary` (`#F8FAFC`) | `#0B0B14` | ~17.5:1 | WCAG AAA |
| Subtítulo (Col. Izq.) | `--text-secondary` (`#94A3B8`) | `#0B0B14` | ~7.5:1 | WCAG AAA (`>= 4.5:1`) |
| Superficie `.contact-card` | `--bg-surface` (`#131222`) / sutil gradiente `#17152B` | `#0B0B14` | — | Card surface |
| Borde `.contact-card` | `--border-subtle` (`rgba(255, 255, 255, 0.08)`) | `#0B0B14` | — | Decorativo |
| Título tarjeta `<h3>` | `--text-primary` (`#F8FAFC`) | `#131222` | ~16.2:1 | WCAG AAA |
| Icono decorativo `↗` | `--accent-magenta` (`#D946EF`) | `#131222` | — | Decorativo (`aria-hidden="true"`) |
| Labels `.form-label` | `--text-primary` (`#F8FAFC`) | `#131222` | ~16.2:1 | WCAG AAA |
| Inputs / Selects / Textarea | `--text-primary` (`#F8FAFC`) sobre `--bg-visual` (`#06060D`) | `#06060D` | ~18.4:1 | WCAG AAA |
| Placeholders | `#94A3B8` (`opacity: 0.78`) | `#06060D` | ~5.8:1 | WCAG AA (`>= 4.5:1`) |
| Borde error campo inválido | `#EF4444` (`rgb(239, 68, 68)`) | `#131222` | — | Requisito explícito HU-EKOLabs-05 |
| Texto error por campo (`.form-error`) | `#FCA5A5` / `#F87171` | `#131222` | >= 6.5:1 | WCAG AA (`>= 4.5:1`) |
| Alerta límite 1000 chars (`.form-hint--limit`) | `--accent-cyan` (`#22D3EE`) | `#131222` | ~9.8:1 | WCAG AAA |
| Texto legal (`.form-legal`) | `--text-secondary` (`#94A3B8`) | `#131222` | ~6.9:1 | WCAG AAA (`>= 4.5:1`) |
| Botón Submit (`.btn--cyan`) | `#0B0B14` sobre `--accent-cyan` (`#22D3EE`) | `#22D3EE` | ~10.8:1 | WCAG AAA |
| Estado éxito (`.form-status--success`) | `#34D399` | `#131222` | ~9.1:1 | WCAG AAA |
| Estado error red (`.form-status--error`) | `#FCA5A5` | `#131222` | ~8.8:1 | WCAG AAA |

---

## 4. Typography & Component Anatomy

### Columna Izquierda (`.contact-intro`)
- **Titular (`<h2 id="contacto-title" class="contact-title">`):** `"Tu próxima idea. Nuestro próximo reto."`
  - `font-size: clamp(2rem, 3.8vw, 3rem); line-height: 1.1; font-weight: var(--font-semibold); letter-spacing: -0.025em; color: var(--text-primary); margin: 0 0 var(--space-4);`
- **Subtítulo (`<p class="contact-subtitle">`):** `"Cuéntanos sobre tu proyecto y te responderemos en menos de 24 horas con una propuesta estratégica."`
  - `font-size: var(--text-base); font-weight: var(--font-regular); line-height: 1.6; color: var(--text-secondary); margin: 0;`

### Columna Derecha (`.contact-card`)
- **Contenedor tarjeta:** `background: linear-gradient(180deg, rgba(25, 22, 46, 0.92) 0%, rgba(19, 18, 34, 0.98) 100%); border: 1px solid var(--border-subtle); border-radius: 24px; padding: var(--space-8);` (en `< 768px`, `padding: var(--space-6);`).
- **Cabecera tarjeta (`.contact-card__header`):** `display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-6);`
  - **Título interno (`<h3 class="contact-card__title">`):** `"Cuéntanos qué imaginas"` (`font-size: 1.25rem; font-weight: var(--font-semibold); color: var(--text-primary); margin: 0;`)
  - **Detalle decorativo (`<span class="contact-card__accent" aria-hidden="true">↗</span>`):** `color: var(--accent-magenta); font-size: 1.125rem;`
- **Campos del `<form id="contact-form" class="contact-form" data-endpoint="/api/contact" novalidate>`:**
  - **Fila 1 (`.form-row--2col`):**
    1. `Nombre` (`#contact-name`, `type="text"`, `required`, `placeholder="Tu nombre"`, `autocomplete="name"`)
    2. `Correo electrónico` (`#contact-email`, `type="email"`, `required`, `placeholder="nombre@empresa.com"`, `autocomplete="email"`)
  - **Fila 2 (`.form-row--2col`):**
    3. `Tipo de proyecto` (`#contact-type`, `<select required>`):
       - `""` → `"Selecciona una opción"`
       - `"Desarrollo Web Estratégico"`
       - `"Aplicaciones Móviles"`
       - `"Software a Medida y Arquitectura"`
       - `"Consultoría UX/UI e Innovación"`
       - `"Ecosistema Completo"`
       - `"Soluciones con IA"` (compatibilidad con tarjeta 05 de `#servicios`)
    4. `Presupuesto estimado` (`#contact-budget`, `<select required>`):
       - `""` → `"Rango de inversión"`
       - `"Menos de $3,000 USD"`
       - `"$3,000 - $8,000 USD"`
       - `"$8,000 - $15,000 USD"`
       - `"Más de $15,000 USD"`
  - **Fila 3 (Ancho completo):**
    5. `Empresa o proyecto (opcional)` (`#contact-company`, `type="text"`, `placeholder="Nombre de tu organización"`, `autocomplete="organization"`)
  - **Fila 4 (Ancho completo):**
    6. `Detalles del proyecto` (`#contact-message`, `<textarea required rows="4" maxlength="1000" placeholder="Cuéntanos tus objetivos, plazos o funcionalidades clave...">`)
       - Alerta límite (`#contact-message-limit`, `role="status"` / `aria-live="polite"`): oculta por defecto; cuando `value.length >= 1000`, muestra `"Has alcanzado el límite máximo de 1000 caracteres."`.
  - **Contenedor de error por campo (`<p id="error-<field>" class="form-error" role="alert">`):** Ubicado inmediatamente debajo de cada campo obligatorio; vacío por defecto.
  - **Texto legal (`.form-legal`):** `"Al enviar este formulario aceptas nuestra política de privacidad."`
  - **Botón Submit (`#contact-submit`, `type="submit"`, `.btn.btn--cyan`):** `"Enviar mensaje →"` (cambia a `"Enviando solicitud..."` y `disabled` mientras el `fetch` está en curso).
  - **Alerta global de estado (`#form-status`, `role="status"`, `aria-live="polite"`):**
    - Éxito: `"¡Mensaje enviado! Nuestro equipo revisará tu proyecto y te contactará en menos de 24 horas."`
    - Error de red: `"No pudimos enviar tu mensaje en este momento. Por favor intenta nuevamente."`

---

## 5. Accessibility & Interaction Contract

- **Validación síncrona antes de `fetch`:**
  - En `submit`, se evalúan todos los campos obligatorios en orden de aparición.
  - Los campos inválidos reciben `aria-invalid="true"`, `aria-describedby` apuntando a su `.form-error`, y borde `#EF4444`.
  - Se hace `.focus()` sobre el primer campo con error.
  - Al editar/corregir (`input` / `change`) un campo inválido, se limpia su estado de error individual si pasa a ser válido.
- **Anti-doble clic:**
  - Flag interno `isSubmitting` + atributo `disabled` en el botón `#contact-submit` durante el `fetch`.
- **Keyboard & Focus:**
  - Todos los controles conservan `:focus-visible` con outline cian `2px solid var(--accent-cyan)` y `outline-offset: 2px`.
  - En móvil (`< 768px`), `font-size: 1rem` (`16px`) en todos los `.form-control` previene el zoom automático en iOS Safari.
