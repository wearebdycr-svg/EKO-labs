---
phase: 06-contacto-briefing
plan: 06
type: execute
wave: 1
depends_on:
  - 01-estructura-base-hero
  - 02-e2e-playwright
  - 03-bento-grid-pilares
  - 04-metodologia-stack
  - 05-casos-estudio
files_modified:
  - src/index.html
  - src/styles/main.css
  - src/scripts/main.js
  - test/hu-ekolabs-05.spec.js
autonomous: true
requirements:
  - HU-EKOLabs-05-Escenario-1
  - HU-EKOLabs-05-Escenario-2
  - HU-EKOLabs-05-Escenario-3
  - HU-EKOLabs-05-Escenario-4
must_haves:
  truths:
    - "En #contacto, el estado inicial muestra todos los campos vacíos con sus placeholders respectivos, selects en su opción inicial vacía ('Selecciona una opción' y 'Rango de inversión'), botón 'Enviar mensaje →' habilitado y ningún mensaje de error visible."
    - "En escritorio (>= 1024px), #contacto presenta 2 columnas (.contact-layout): columna izquierda con H2 'Tu próxima idea. Nuestro próximo reto.' + subtítulo, y columna derecha con tarjeta 'Cuéntanos qué imaginas' y filas 1 y 2 en 2 columnas."
    - "En móvil (< 768px), las filas de 2 columnas (Nombre/Correo y Tipo/Presupuesto) se apilan a 1 columna, todos los inputs/selects/textarea tienen font-size >= 16px y no hay desbordamiento horizontal."
    - "Al enviar datos válidos, el botón cambia temporalmente a 'Enviando solicitud...' (disabled, anti-doble clic), se envía el payload JSON vía fetch POST a data-endpoint='/api/contact', los campos se limpian y aparece '¡Mensaje enviado! Nuestro equipo revisará tu proyecto y te contactará en menos de 24 horas.'."
    - "En 'Detalles del proyecto' (maxlength='1000'), al alcanzar 1000 caracteres se bloquea la entrada adicional y se muestra 'Has alcanzado el límite máximo de 1000 caracteres.'."
    - "Ante campos obligatorios vacíos o correo inválido, se cancela el envío HTTP, los campos con error reciben aria-invalid='true' y borde rojo #EF4444 (rgb(239, 68, 68)), se enfoca el primer campo inválido y se muestran 'Este campo es obligatorio.' e 'Ingresa un correo electrónico válido.' debajo de los campos respectivos."
  artifacts:
    - path: src/index.html
      provides: Sección #contacto semántica de 2 columnas con formulario #contact-form (data-endpoint="/api/contact"), los 6 campos, contenedores de error por campo, alerta de límite 1000 caracteres, texto legal y botón submit
    - path: src/styles/main.css
      provides: Estilos responsivos de .contact-layout, .contact-intro, .contact-card, .form-row--2col, .form-control[aria-invalid="true"] (#EF4444), .form-error, .form-hint, .form-legal y font-size >= 16px en móvil
    - path: src/scripts/main.js
      provides: Lógica de initContactForm() con validación síncrona (Constraint Validation API / JS Vanilla), límite 1000 chars, fetch POST JSON con protección anti-doble clic y manejo de estados éxito/error de red
    - path: test/hu-ekolabs-05.spec.js
      provides: Suite E2E Playwright cubriendo los 4 escenarios Gherkin, error de red y responsividad móvil (< 768px, font-size >= 16px)
  key_links:
    - from: src/index.html
      to: src/scripts/main.js
      via: "IDs #contact-form, #contact-name, #contact-email, #contact-type, #contact-budget, #contact-company, #contact-message, #contact-message-limit, #contact-submit, #form-status y #error-*"
    - from: src/scripts/main.js
      to: src/index.html
      via: "initBentoGridCtas() preseleccionando #contact-type desde #servicios y initContactForm() validando y enviando JSON vía POST a data-endpoint"
    - from: test/hu-ekolabs-05.spec.js
      to: src/index.html
      via: "Selectores #contacto, #contact-form, labels accesibles, page.route('**/api/contact') y aserciones CSS #EF4444 / font-size >= 16px"
---

<objective>
Implementar la Fase 6 (`HU-EKOLabs-05: Formulario de Captación y Briefing de Proyecto`) en `#contacto`, respetando las decisiones cerradas en [06-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/06-CONTEXT.md) y el contrato visual aprobado en [06-UI-SPEC.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/06-UI-SPEC.md), con validación síncrona en cliente, envío `fetch` `POST` JSON con protección anti-doble clic y verificación E2E completa en Playwright.
</objective>

<execution_context>
- [06-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/06-CONTEXT.md)
- [06-UI-SPEC.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/06-UI-SPEC.md)
- [src/index.html](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/src/index.html)
- [src/styles/main.css](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/src/styles/main.css)
- [src/scripts/main.js](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/src/scripts/main.js)
- [playwright.config.js](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/playwright.config.js)
</execution_context>

<tasks>

<task type="auto">
  <name>Task 1: Actualizar sección #contacto en src/index.html con layout de 2 columnas y 6 campos de HU-EKOLabs-05</name>
  <files>src/index.html</files>
  <action>
    Reemplazar el contenido actual de `<section id="contacto" class="section section--contact" aria-labelledby="contacto-title">` en `src/index.html` por la estructura definitiva definida en `06-UI-SPEC.md` y `06-CONTEXT.md`:
    - Contenedor `.container > .contact-layout`:
      - Columna izquierda (`.contact-intro`):
        - `<h2 id="contacto-title" class="contact-title">Tu próxima idea. Nuestro próximo reto.</h2>`
        - `<p class="contact-subtitle">Cuéntanos sobre tu proyecto y te responderemos en menos de 24 horas con una propuesta estratégica.</p>`
      - Columna derecha (`.contact-card`):
        - `.contact-card__header` con `<h3 class="contact-card__title">Cuéntanos qué imaginas</h3>` y `<span class="contact-card__accent" aria-hidden="true">↗</span>`.
        - `<form id="contact-form" class="contact-form" data-endpoint="/api/contact" novalidate>`:
          - Fila 1 (`.form-row--2col`):
            - `#contact-name` (`type="text"`, `name="name"`, `required`, `autocomplete="name"`, `placeholder="Tu nombre"`, label `"Nombre"`) + `<p id="error-contact-name" class="form-error" role="alert"></p>`
            - `#contact-email` (`type="email"`, `name="email"`, `required`, `autocomplete="email"`, `placeholder="nombre@empresa.com"`, label `"Correo electrónico"`) + `<p id="error-contact-email" class="form-error" role="alert"></p>`
          - Fila 2 (`.form-row--2col`):
            - `#contact-type` (`name="projectType"`, `<select required>`, label `"Tipo de proyecto"`): opciones `""` (`"Selecciona una opción"`), `"Desarrollo Web Estratégico"`, `"Aplicaciones Móviles"`, `"Software a Medida y Arquitectura"`, `"Consultoría UX/UI e Innovación"`, `"Ecosistema Completo"`, `"Soluciones con IA"` + `<p id="error-contact-type" class="form-error" role="alert"></p>`
            - `#contact-budget` (`name="budget"`, `<select required>`, label `"Presupuesto estimado"`): opciones `""` (`"Rango de inversión"`), `"Menos de $3,000 USD"`, `"$3,000 - $8,000 USD"`, `"$8,000 - $15,000 USD"`, `"Más de $15,000 USD"` + `<p id="error-contact-budget" class="form-error" role="alert"></p>`
          - Fila 3 (ancho completo):
            - `#contact-company` (`type="text"`, `name="company"`, `autocomplete="organization"`, `placeholder="Nombre de tu organización"`, label `"Empresa o proyecto (opcional)"`)
          - Fila 4 (ancho completo):
            - `#contact-message` (`name="message"`, `rows="4"`, `required`, `maxlength="1000"`, `placeholder="Cuéntanos tus objetivos, plazos o funcionalidades clave..."`, label `"Detalles del proyecto"`) + `<p id="contact-message-limit" class="form-hint" role="status" aria-live="polite"></p>` + `<p id="error-contact-message" class="form-error" role="alert"></p>`
          - `<p class="form-legal">Al enviar este formulario aceptas nuestra política de privacidad.</p>`
          - `<p id="form-status" class="form-status" role="status" aria-live="polite"></p>`
          - `<div class="form-actions"><button id="contact-submit" type="submit" class="btn btn--cyan">Enviar mensaje →</button></div>`
  </action>
  <verify>
    Inspeccionar `src/index.html` confirmando los IDs, labels, placeholders exactos, `maxlength="1000"`, `data-endpoint="/api/contact"` y preservación de `#contact-type` para `initBentoGridCtas()`.
  </verify>
  <done>
    `src/index.html` contiene la sección `#contacto` completa según `06-UI-SPEC.md` y `06-CONTEXT.md`.
  </done>
</task>

<task type="auto">
  <name>Task 2: Estilizar layout 2 columnas, tarjeta de formulario, errores (#EF4444) y responsividad móvil en src/styles/main.css</name>
  <files>src/styles/main.css</files>
  <action>
    Actualizar la sección `/* Contact Section & Form */` en `src/styles/main.css`:
    - `.contact-layout`: `display: grid; grid-template-columns: 1fr; gap: var(--space-8);` en móvil/tablet; y en `@media (min-width: 1024px)`: `grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); gap: var(--space-12); align-items: start;`.
    - `.contact-intro`, `.contact-title`, `.contact-subtitle`: tipografía display y contraste WCAG AA/AAA conforme a `06-UI-SPEC.md`.
    - `.contact-card`: superficie elevada dark-mode con `border-radius: 24px`, borde `--border-subtle`, padding `--space-6` en móvil y `--space-8` en `>= 768px`, `.contact-card__header` y `.contact-card__accent` en `--accent-magenta`.
    - `.form-row--2col`: `display: grid; grid-template-columns: 1fr; gap: var(--space-4);` en `< 768px`, pasando a `grid-template-columns: repeat(2, 1fr);` en `@media (min-width: 768px)`.
    - `.form-control`: `font-size: 1rem;` (`16px` garantizado en todos los viewports, incluyendo `< 768px` para evitar zoom en iOS Safari), estilo select oscuro limpio, `:focus-visible` con outline cian.
    - `.form-control[aria-invalid="true"]`: `border-color: #EF4444;` (exacto `#EF4444` requerido por Escenario 4).
    - `.form-error`, `.form-hint`, `.form-hint--limit`, `.form-legal`, `.form-status--success`, `.form-status--error` y estado `:disabled` de `#contact-submit`.
  </action>
  <verify>
    Verificar que no existan estilos duplicados o conflictivos con `.contact-card` previo y que en `< 768px` las filas se apilen a 1 columna con `font-size: 16px` (`1rem`).
  </verify>
  <done>
    `src/styles/main.css` implementa el diseño responsivo, estados de error `#EF4444` y contraste WCAG AA/AAA de `06-UI-SPEC.md`.
  </done>
</task>

<task type="auto">
  <name>Task 3: Implementar validación síncrona, límite 1000 caracteres y envío POST JSON anti-doble clic en src/scripts/main.js</name>
  <files>src/scripts/main.js</files>
  <action>
    Reemplazar `initContactForm()` en `src/scripts/main.js` manteniendo intacto `initBentoGridCtas()` y el resto de módulos:
    - Referenciar `#contact-form`, `#contact-name`, `#contact-email`, `#contact-type`, `#contact-budget`, `#contact-company`, `#contact-message`, `#contact-message-limit`, `#contact-submit`, `#form-status` y cada `#error-<id>`.
    - **Límite de 1000 caracteres en `#contact-message`:**
      - En evento `input`, si `messageInput.value.length >= 1000`, mostrar `"Has alcanzado el límite máximo de 1000 caracteres."` en `#contact-message-limit` con clase `.form-hint--limit`; si es menor a 1000, limpiar ese aviso.
    - **Validación síncrona al enviar (`submit`) usando Constraint Validation API / JS Vanilla:**
      - Validar `name` (no vacío), `email` (no vacío + formato válido `emailInput.checkValidity()` y regex `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`), `projectType` (no vacío), `budget` (no vacío) y `message` (no vacío).
      - Para campo vacío: `"Este campo es obligatorio."`.
      - Para correo no vacío con formato inválido: `"Ingresa un correo electrónico válido."`.
      - Si algún campo falla: asignar `aria-invalid="true"`, enlazar `aria-describedby` al `#error-*` correspondiente, cancelar el envío HTTP (`return`), enfocar el primer campo con error (`.focus()`), y limpiar errores individuales dinámicamente cuando el usuario edite (`input`/`change`) y el campo pase a ser válido.
    - **Envío asíncrono `fetch` `POST` JSON + protección anti-doble clic:**
      - Usar flag `isSubmitting` y `submitBtn.disabled = true`, cambiando el texto a `"Enviando solicitud..."`.
      - Enviar `fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, projectType, budget, company, message }) })` donde `endpoint = form.getAttribute("data-endpoint") || "/api/contact"`.
      - Si `response.ok`: limpiar errores y aviso de límite, ejecutar `form.reset()`, mostrar `"¡Mensaje enviado! Nuestro equipo revisará tu proyecto y te contactará en menos de 24 horas."` en `#form-status` (`.form-status--success`).
      - Si falla la red o `!response.ok`: mostrar `"No pudimos enviar tu mensaje en este momento. Por favor intenta nuevamente."` en `#form-status` (`.form-status--error`) preservando los valores del formulario.
      - En `finally`: restaurar `isSubmitting = false`, `submitBtn.disabled = false` y texto `"Enviar mensaje →"`.
  </action>
  <verify>
    Revisar `src/scripts/main.js` comprobando que `initContactForm()` no realiza `fetch` si falla la validación síncrona, deshabilita el botón durante `fetch` y limpia errores al corregir campos.
  </verify>
  <done>
    `src/scripts/main.js` implementa toda la lógica de validación, límite de caracteres y envío `POST` JSON de `HU-EKOLabs-05`.
  </done>
</task>

<task type="auto">
  <name>Task 4: Crear suite E2E test/hu-ekolabs-05.spec.js y ejecutar suite completa de Playwright</name>
  <files>test/hu-ekolabs-05.spec.js</files>
  <action>
    Crear `test/hu-ekolabs-05.spec.js` cubriendo los 4 escenarios Gherkin de `HU-EKOLabs-05` + verificaciones responsivas y error de red:
    1. **Escenario 1 (Estado inicial del formulario):** En `#contacto`, todos los campos están vacíos mostrando sus placeholders, selects en opción vacía, botón `"Enviar mensaje →"` habilitado y sin mensajes de error visibles.
    2. **Escenario 2 (Envío exitoso - Happy Path):** Interceptar `POST **/api/contact` con `page.route` (con breve demora simulada para observar `"Enviando solicitud..."` y botón `disabled`), llenar `"Carlos Méndez"`, `"carlos@empresa.com"`, `"Desarrollo Web Estratégico"`, `"$3,000 - $8,000 USD"`, `"Necesitamos rediseñar nuestro e-commerce"`, hacer clic en `"Enviar mensaje →"`, verificar estado `"Enviando solicitud..."`, payload JSON enviado por `POST`, limpieza de campos y alerta `"¡Mensaje enviado! Nuestro equipo revisará tu proyecto y te contactará en menos de 24 horas."`. También cubrir el caso de error de red (`route.abort()` / status `500`) verificando `"No pudimos enviar tu mensaje en este momento. Por favor intenta nuevamente."`.
    3. **Escenario 3 (Límite máximo alcanzado en Textarea):** Ingresar/pegar 1005 caracteres en `"Detalles del proyecto"`, verificar que el valor queda truncado a 1000 (`maxlength="1000"`) y se muestra `"Has alcanzado el límite máximo de 1000 caracteres."`.
    4. **Escenario 4 (Validación de entradas inválidas y campos obligatorios):** Dejar vacío `"Nombre"`, escribir `"correo-invalido"` en `"Correo electrónico"` y no seleccionar `"Tipo de proyecto"`, hacer clic en `"Enviar mensaje →"`, verificar que NO se dispara petición `POST`, los campos con error muestran borde rojo `rgb(239, 68, 68)` (`#EF4444`), el primer campo inválido recibe foco y se muestran `"Este campo es obligatorio."` e `"Ingresa un correo electrónico válido."` debajo de los campos respectivos.
    5. **Responsividad móvil (`< 768px`) y escritorio (`>= 1024px`):** En `mobile-360` verificar apilamiento a 1 columna de las filas Nombre/Correo y Tipo/Presupuesto, `font-size >= 16px` en inputs/selects/textarea y cero desbordamiento horizontal; en `desktop-1440` verificar layout de 2 columnas en `#contacto` y filas de 2 columnas en el formulario.

    Ejecutar `npx playwright test` (toda la suite: `hu-ekolabs-01` a `hu-ekolabs-05`) y confirmar 0 fallos.
  </action>
  <verify>
    Ejecutar `npx playwright test` y comprobar que todos los tests de `test/hu-ekolabs-05.spec.js` y la suite completa de regresión (`01`–`04`) pasan sin fallos.
  </verify>
  <done>
    `test/hu-ekolabs-05.spec.js` creado y suite completa de Playwright ejecutada en verde (`0 failed`).
  </done>
</task>

</tasks>

<verification>
1. `npx playwright test test/hu-ekolabs-05.spec.js` pasa en `mobile-360`, `tablet-768` y `desktop-1440`.
2. `npx playwright test` (suite completa `01`–`05`) pasa sin regresiones (`0 failed`).
</verification>

<success_criteria>
- Los 4 escenarios Gherkin de `HU-EKOLabs-05` verificados y pasando en Playwright.
- Preselección de `#contact-type` desde `#servicios` (`HU-EKOLabs-02`) intacta.
- Sin desbordamiento horizontal y `font-size >= 16px` en móvil (`< 768px`).
</success_criteria>

<output>
Al finalizar la ejecución, crear `.planning/06-SUMMARY.md` y actualizar `.planning/STATE.md`.
</output>
