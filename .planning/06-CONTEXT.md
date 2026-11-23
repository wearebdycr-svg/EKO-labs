# Fase 6 — Contexto y Especificación (HU-EKOLabs-05)

**Fase:** 6 — Formulario de Captación y Briefing de Proyecto
**ID y Título:** `HU-EKOLabs-05: Formulario de Captación y Briefing de Proyecto`
**Estado:** Decisiones cerradas (`/gsd-discuss-phase 6`)

## Decisiones Locked (`/gsd-discuss-phase 6`)

### 1. Endpoint POST Configurable (`data-endpoint`)
- El `<form id="contact-form">` expondrá el atributo `data-endpoint="/api/contact"` (con fallback por defecto a `"/api/contact"` en JS) y enviará el payload en formato JSON vía `fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(...) })`.
- En pruebas E2E de Playwright (`test/hu-ekolabs-05.spec.js`), las peticiones `POST` al endpoint configurado se interceptarán con `page.route` para verificar el payload JSON, el estado intermedio `"Enviando solicitud..."`, el estado de éxito y el manejo de errores de red sin requerir servidor backend activo.

### 2. Opciones de `Tipo de proyecto` y Compatibilidad con `#servicios`
- El `<select id="contact-type">` incluirá las **6 opciones exactas de HU-EKOLabs-05** (`"Selecciona una opción"` con `value=""` como placeholder inicial + `"Desarrollo Web Estratégico"`, `"Aplicaciones Móviles"`, `"Software a Medida y Arquitectura"`, `"Consultoría UX/UI e Innovación"`, `"Ecosistema Completo"`), manteniendo además `"Soluciones con IA"` como opción compatible para que el CTA de la tarjeta 05 en `#servicios` (`data-project="Soluciones con IA"`) continúe preseleccionando correctamente sin romper HU-EKOLabs-02.

### 3. Reglas de Campos Obligatorios y Validación Síncrona
- **Obligatorios (`required`):** `Nombre`, `Correo electrónico`, `Tipo de proyecto`, `Presupuesto estimado` y `Detalles del proyecto`.
- **Opcional:** `Empresa o proyecto (opcional)`.
- **Validación síncrona en cliente (Constraint Validation API / JS Vanilla):**
  - Al enviar (`submit` con `novalidate` para controlar UI de errores consistente), se validan los campos síncronamente antes de ejecutar `fetch`.
  - Si hay errores: se cancela el envío HTTP, los campos inválidos reciben estado de error (`aria-invalid="true"`, borde en rojo `#EF4444`), se enfoca el primer campo con error y se muestran los mensajes específicos debajo de cada campo respectivo:
    - Campo vacío / select sin opción: `"Este campo es obligatorio."`
    - Formato de correo inválido: `"Ingresa un correo electrónico válido."`
  - **Textarea `Detalles del proyecto`:** Atributo `maxlength="1000"`. Cuando la longitud alcanza los `1000` caracteres, el campo bloquea caracteres adicionales y muestra la alerta informativa `"Has alcanzado el límite máximo de 1000 caracteres."`.

### 4. Envío Asíncrono, Anti-Doble Clic y Estados de UI
- Mientras el envío `fetch` está en curso:
  - El botón Submit se deshabilita (`disabled`) y cambia su texto a `"Enviando solicitud..."` (protección anti-doble clic / debouncing).
- **Éxito (`response.ok`):**
  - Se limpian todos los campos del formulario (`form.reset()`), se restauran estados de validación, se rehabilita el botón (`"Enviar mensaje →"`) y se muestra la alerta de éxito: `"¡Mensaje enviado! Nuestro equipo revisará tu proyecto y te contactará en menos de 24 horas."`
- **Error de red o respuesta no exitosa:**
  - Se rehabilita el botón (`"Enviar mensaje →"`) preservando los datos ingresados por el usuario y se muestra la alerta de error: `"No pudimos enviar tu mensaje en este momento. Por favor intenta nuevamente."`

### 5. Texto Legal y Layout Responsivo
- **Texto legal:** `"Al enviar este formulario aceptas nuestra política de privacidad."` se renderiza como texto plano con énfasis sutil (sin enlaces rotos).
- **Layout 2 columnas en escritorio (`>= 768px` / `>= 1024px`):** Columna izquierda con titular H2 y subtítulo; columna derecha con tarjeta de formulario (`"Cuéntanos qué imaginas"`), filas 1 y 2 en grid de 2 columnas (Nombre/Correo y Tipo/Presupuesto) y filas 3 y 4 a ancho completo.
- **Móvil (`< 768px`):** Las filas de 2 columnas se apilan a `1` columna y todos los `<input>`, `<select>` y `<textarea>` mantienen `font-size >= 16px` para evitar el zoom automático en iOS Safari.

## Historia de Usuario
Como cliente interesado en contratar los servicios de EKO Labs, quiero completar un formulario estructurado con los datos de mi proyecto y presupuesto, para solicitar una cotización formal de manera rápida y sin errores.

## Contrato de UI y Copywriting
- **Sección destino:** `#contacto`
- **Columna Izquierda:**
  - **Titular (`<h2>`):** `"Tu próxima idea. Nuestro próximo reto."`
  - **Subtítulo:** `"Cuéntanos sobre tu proyecto y te responderemos en menos de 24 horas con una propuesta estratégica."`
- **Columna Derecha (Tarjeta de Formulario):**
  - **Título interno:** `"Cuéntanos qué imaginas"`
  - **Campo 1 (Texto - Fila 1 Izq):** Label `"Nombre"` | Placeholder `"Tu nombre"`
  - **Campo 2 (Email - Fila 1 Der):** Label `"Correo electrónico"` | Placeholder `"nombre@empresa.com"`
  - **Campo 3 (Select - Fila 2 Izq):** Label `"Tipo de proyecto"` | Opciones: `"Selecciona una opción"`, `"Desarrollo Web Estratégico"`, `"Aplicaciones Móviles"`, `"Software a Medida y Arquitectura"`, `"Consultoría UX/UI e Innovación"`, `"Ecosistema Completo"` (+ `"Soluciones con IA"` por compatibilidad con `#servicios`)
  - **Campo 4 (Select - Fila 2 Der):** Label `"Presupuesto estimado"` | Opciones: `"Rango de inversión"`, `"Menos de $3,000 USD"`, `"$3,000 - $8,000 USD"`, `"$8,000 - $15,000 USD"`, `"Más de $15,000 USD"`
  - **Campo 5 (Texto - Fila 3 Ancho completo):** Label `"Empresa o proyecto (opcional)"` | Placeholder `"Nombre de tu organización"`
  - **Campo 6 (Textarea - Fila 4 Ancho completo):** Label `"Detalles del proyecto"` | Placeholder `"Cuéntanos tus objetivos, plazos o funcionalidades clave..."` (`maxlength="1000"`)
  - **Texto legal:** `"Al enviar este formulario aceptas nuestra política de privacidad."`
  - **Botón Submit (Cian):** `"Enviar mensaje →"`
- **Mensajes de estado y validación:**
  - Error campo vacío: `"Este campo es obligatorio."`
  - Error formato correo: `"Ingresa un correo electrónico válido."`
  - Error límite máximo de caracteres en detalles: `"Has alcanzado el límite máximo de 1000 caracteres."`
  - Estado enviando: `"Enviando solicitud..."` (botón deshabilitado).
  - Estado éxito: `"¡Mensaje enviado! Nuestro equipo revisará tu proyecto y te contactará en menos de 24 horas."`
  - Estado error red: `"No pudimos enviar tu mensaje en este momento. Por favor intenta nuevamente."`

## Criterios de Aceptación (Gherkin)
1. **Escenario 1 (Estado inicial del formulario):**
   - *Dado* que el usuario visualiza la sección `#contacto`,
   - *Cuando* el formulario se renderiza por primera vez,
   - *Entonces* todos los campos deben estar vacíos mostrando sus respectivos placeholders, el botón `"Enviar mensaje →"` debe estar habilitado y no debe mostrarse ningún mensaje de error.
2. **Escenario 2 (Envío exitoso - Happy Path):**
   - *Dado* que el usuario ingresa `"Carlos Méndez"` en `"Nombre"`, `"carlos@empresa.com"` en `"Correo electrónico"`, selecciona `"Desarrollo Web Estratégico"` en `"Tipo de proyecto"`, `"$3,000 - $8,000 USD"` en `"Presupuesto estimado"` y escribe `"Necesitamos rediseñar nuestro e-commerce"` en `"Detalles del proyecto"`,
   - *Cuando* hace clic en `"Enviar mensaje →"`,
   - *Entonces* el botón cambia temporalmente a `"Enviando solicitud..."`, se envía el payload JSON vía `POST` al endpoint configurado, los campos se limpian y se despliega la alerta de éxito `"¡Mensaje enviado! Nuestro equipo revisará tu proyecto y te contactará en menos de 24 horas."`.
3. **Escenario 3 (Límite máximo alcanzado en Textarea):**
   - *Dado* que el usuario escribe o pega texto en el campo `"Detalles del proyecto"`,
   - *Cuando* la longitud del texto alcanza el límite máximo de 1000 caracteres,
   - *Entonces* el campo debe bloquear la entrada de caracteres adicionales (`maxlength="1000"`) y mostrar la alerta informativa `"Has alcanzado el límite máximo de 1000 caracteres."`.
4. **Escenario 4 (Validación de entradas inválidas y campos obligatorios):**
   - *Dado* que el usuario deja vacío el campo `"Nombre"`, escribe `"correo-invalido"` en `"Correo electrónico"` y no selecciona ningún `"Tipo de proyecto"`,
   - *Cuando* hace clic en `"Enviar mensaje →"`,
   - *Entonces* se cancela el envío HTTP, se enfocan los campos con error resaltando su borde en rojo (`#EF4444`) y se muestran los mensajes `"Este campo es obligatorio."` y `"Ingresa un correo electrónico válido."` debajo de los campos respectivos.

## Restricciones Técnicas y Stack
- Validación síncrona en cliente mediante Constraint Validation API / JS Vanilla antes del envío `fetch` asíncrono con protección anti-doble clic (debouncing / estado `disabled`).
- En móvil (`< 768px`), las filas de 2 columnas (Nombre/Correo y Tipo/Presupuesto) deben apilarse a 1 columna con `font-size >= 16px` en los inputs para evitar el zoom automático en iOS Safari.
