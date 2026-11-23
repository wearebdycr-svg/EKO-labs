---
phase: 06-contacto-briefing
plan: 06
subsystem: contacto-briefing
tags: [html5, css-grid, vanilla-js, constraint-validation, fetch-post, playwright, a11y]
status: complete
dependency_graph:
  requires: [01-estructura-base-hero, 02-e2e-playwright, 03-bento-grid-pilares, 04-metodologia-stack, 05-casos-estudio]
  provides: [contacto-layout-2col, contact-form-validation, contact-form-post-json, hu-ekolabs-05-e2e]
  affects: [src/index.html, src/styles/main.css, src/scripts/main.js, test/hu-ekolabs-05.spec.js]
tech-stack:
  added: []
  patterns: [CSS Grid 2-col layout (>= 1024px) + 2-col form rows (>= 768px), Constraint Validation API + Vanilla JS, fetch POST JSON with anti-double-click disabled state]
key-files:
  created:
    - test/hu-ekolabs-05.spec.js
  modified:
    - src/index.html
    - src/styles/main.css
    - src/scripts/main.js
decisions:
  - "Formulario #contact-form con data-endpoint='/api/contact' y envío fetch POST JSON; compatibilidad preservada con initBentoGridCtas() mediante opción 'Soluciones con IA' en #contact-type."
  - "Validación síncrona en cliente con Constraint Validation API y Vanilla JS: #EF4444 (rgb(239, 68, 68)) en aria-invalid='true', foco automático en el primer campo inválido y limpieza dinámica al corregir."
  - "En móvil (< 768px), filas apiladas a 1 columna y font-size: 1rem (16px) en .form-control para prevenir zoom automático en iOS Safari."
metrics:
  duration: "~4m"
  completed_date: "2026-11-23"
  tasks_completed: 4
  tests_passed: 51
  tests_skipped: 27
  tests_failed: 0
---

# Phase 06 Summary: Formulario de Captación y Briefing de Proyecto (`HU-EKOLabs-05`)

## Qué se implementó

1. **Sección `#contacto` en [src/index.html](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/src/index.html):**
   - Layout de 2 columnas (`.contact-layout`): columna izquierda `.contact-intro` con `<h2 id="contacto-title">` (`"Tu próxima idea. Nuestro próximo reto."`) y subtítulo; columna derecha `.contact-card` con cabecera (`"Cuéntanos qué imaginas"` + `↗`) y `<form id="contact-form" data-endpoint="/api/contact" novalidate>`.
   - Los 6 campos de `HU-EKOLabs-05`: `Nombre` (`#contact-name`), `Correo electrónico` (`#contact-email`), `Tipo de proyecto` (`#contact-type`, con opción inicial vacía `"Selecciona una opción"`, las 5 opciones de `HU-EKOLabs-05` y `"Soluciones con IA"` para compatibilidad con `#servicios`), `Presupuesto estimado` (`#contact-budget`, con opción inicial vacía `"Rango de inversión"`), `Empresa o proyecto (opcional)` (`#contact-company`) y `Detalles del proyecto` (`#contact-message`, `maxlength="1000"`).
   - Contenedores de error por campo (`#error-contact-*`), alerta de límite (`#contact-message-limit`), texto legal (`.form-legal`), alerta global (`#form-status`) y botón `#contact-submit` (`"Enviar mensaje →"`).

2. **Estilos Responsivos y Accesibilidad en [src/styles/main.css](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/src/styles/main.css):**
   - `.contact-layout` en `1fr` (< 1024px) y `minmax(0, 0.85fr) minmax(0, 1.15fr)` (>= 1024px).
   - `.form-row--2col` apilado a `1fr` (< 768px) y `repeat(2, 1fr)` (>= 768px).
   - `.form-control` con `font-size: 1rem` (`16px` en todos los viewports), `.form-control[aria-invalid="true"] { border-color: #EF4444; }`, `.form-error`, `.form-hint--limit`, `.form-legal`, `.form-status--success`, `.form-status--error` y `.btn:disabled`.

3. **Lógica de Validación y Envío en [src/scripts/main.js](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/src/scripts/main.js):**
   - `initContactForm()` con validación síncrona en `submit` (Constraint Validation API / Vanilla JS), mensajes `"Este campo es obligatorio."` e `"Ingresa un correo electrónico válido."`, foco en el primer campo inválido, limpieza dinámica al editar, alerta `"Has alcanzado el límite máximo de 1000 caracteres."` al llegar a 1000 caracteres, protección anti-doble clic (`disabled` + `"Enviando solicitud..."`), envío `fetch` `POST` JSON a `data-endpoint`, reset + alerta de éxito y manejo de error de red preservando los datos ingresados.

4. **Verificación E2E Playwright ([test/hu-ekolabs-05.spec.js](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/test/hu-ekolabs-05.spec.js)):**
   - `test/hu-ekolabs-05.spec.js`: **17 passed**, **4 skipped** (por filtro de viewport entre proyectos), **0 failed**.
   - Suite completa (`npx playwright test`, `01`–`05` en `mobile-360`, `tablet-768` y `desktop-1440`): **51 passed**, **27 skipped**, **0 failed** (11.1s).

## Self-Check: PASSED
- [x] `src/index.html` actualizado
- [x] `src/styles/main.css` actualizado
- [x] `src/scripts/main.js` actualizado
- [x] `test/hu-ekolabs-05.spec.js` creado y verificado
- [x] Suite completa `npx playwright test`: `51 passed`, `27 skipped`, `0 failed`
