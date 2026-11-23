# Fase 7 — Contexto y Especificación (HU-EKOLabs-06)

**Fase:** 7 — Cierre de Marca (Callout Final) y Footer Institucional
**ID y Título:** `HU-EKOLabs-06: Cierre de Marca (Callout Final) y Footer Institucional`
**Estado:** Decisiones cerradas (`/gsd-discuss-phase 7`)

## Decisiones Locked (`/gsd-discuss-phase 7`)

### 1. Estructura Semántica del Pre-Footer y Footer
- La franja **Pre-Footer (Callout Final)** se ubicará como bloque final de cierre (antes de la línea divisoria horizontal que da paso a la barra del Footer), utilizando etiquetas semánticas `<section>` (al final de `<main>` o parte superior de `<footer>`) y `<footer>` para el pie de página institucional.
- Una línea divisoria horizontal (`1px solid var(--border-subtle)`) separará visualmente el bloque Pre-Footer de la barra inferior del Footer.
- La navegación institucional dentro del Footer usará `<nav aria-label="Navegación secundaria">`.

### 2. Coordinación de Scroll Suave y `focus()` al Pulsar `"Iniciar proyecto ↗"`
- Al hacer clic en el botón magenta `"Iniciar proyecto ↗"` dentro del Footer (`href="#contacto"`):
  - Se interceptará el evento `click` en `src/scripts/main.js` para ejecutar `scrollIntoView({ behavior: "smooth", block: "start" })` hacia `#contacto` (respetando `prefers-reduced-motion`).
  - Inmediatamente se colocará el foco activo en el primer input `"Nombre"` (`#contact-name`) mediante `nameInput.focus({ preventScroll: true })`, garantizando que `document.activeElement === nameInput` sin interrumpir ni romper la animación de desplazamiento suave.

### 3. Disposición Responsiva en Escritorio (`>= 1024px`) y Móvil (`360px`)
- **Escritorio (`>= 1024px`):**
  - El Pre-Footer muestra el eyebrow, el titular H2 `"Let's build something that moves you forward."` y el subtítulo alineados a la izquierda sobre la línea divisoria horizontal.
  - La barra del Footer se distribuye horizontalmente en **3 áreas**: Logotipo `"EKO Labs"` a la izquierda, navegación secundaria + botón magenta `"Iniciar proyecto ↗"` al centro, y texto de copyright a la derecha.
- **Móvil (`360px`):**
  - El titular H2 escala fluidamente con `font-size: clamp(1.75rem, 4vw, 3rem)` sin desbordarse horizontalmente (`scrollWidth <= innerWidth`).
  - Los 3 bloques principales del Footer se apilan verticalmente centrados con un espaciado mínimo de `16px` (`gap >= 16px`).
  - Dentro del bloque central, los 5 enlaces de navegación se muestran centrados con `flex-wrap: wrap` (`gap: 12px`–`16px`) y el botón magenta `"Iniciar proyecto ↗"` se ubica debajo centrado.

### 4. Estilo Visual del Pre-Footer y Contraste del Copyright
- El Pre-Footer mantendrá la estética oscura consistente con el resto del Home (`--bg-primary`), usando el mismo estilo de etiqueta eyebrow cian/acento que `#servicios`, `#proceso` y `#proyectos`, y una línea divisoria sutil (`1px solid var(--border-subtle)`).
- El texto legal `"© 2026 EKO Labs. Todos los derechos reservados."` mantendrá contraste legible (`>= 4.5:1`) sobre el fondo oscuro del Footer.

## Historia de Usuario
Como visitante que ha recorrido todo el Home, quiero encontrar un cierre inspirador con acceso rápido a iniciar un proyecto y enlaces institucionales en el pie de página, para completar mi recorrido de navegación desde cualquier punto final de la página.

## Contrato de UI y Copywriting
- **Franja Pre-Footer (Banner de cierre):**
  - **Etiqueta superior:** `"¿LISTO PARA EMPEZAR?"`
  - **Titular principal (`<h2>`):** `"Let's build something that moves you forward."`
  - **Subtítulo:** `"Transformemos tu visión en un producto digital escalable y de alto rendimiento."`
- **Footer (Pie de página inferior):**
  - **Izquierda:** Logotipo `"EKO Labs"`.
  - **Centro (`<nav aria-label="Navegación secundaria">`):** Enlaces `"Servicios"` (`#servicios`), `"Proyectos"` (`#proyectos`), `"Proceso"` (`#proceso`), `"Nosotros"` (`#nosotros`), `"FAQ"` (`#faq`) + botón magenta (`btn--magenta`) `"Iniciar proyecto ↗"` (`#contacto`).
  - **Derecha:** `"© 2026 EKO Labs. Todos los derechos reservados."`

## Criterios de Aceptación (Gherkin)
- **Escenario 1 (Renderizado en escritorio):** Dado que el usuario hace scroll hasta el final del documento en escritorio (`>= 1024px`), cuando visualiza el bloque final, entonces debe mostrarse el titular `"Let's build something that moves you forward."` alineado a la izquierda sobre una línea divisoria horizontal, y debajo la barra del Footer distribuida en 3 áreas (Logo, Navegación + CTA magenta, Copyright).
- **Escenario 2 (Acción del botón CTA del Footer):** Dado que el usuario hace clic en `"Iniciar proyecto ↗"` dentro del Footer, cuando se ejecuta el evento, entonces la página realiza un desplazamiento suave hacia arriba hasta `#contacto` y coloca el foco activo (`focus()`) en el primer input `"Nombre"` del formulario.
- **Escenario 3 (Adaptabilidad en pantallas móviles - Límite mínimo):** Dado que el sitio se visualiza en un smartphone de `360px` de ancho, cuando se renderiza el Pre-Footer y el Footer, entonces el titular H2 debe escalar fluidamente mediante `clamp()` sin desbordarse horizontalmente, y los elementos del Footer deben apilarse verticalmente centrados con espaciado mínimo de `16px` entre bloques.
- **Escenario 4 (Verificación de año dinámico o estático de copyright):** Dado que se carga el Footer en el entorno de producción, cuando se inspecciona el texto legal derecho, entonces debe leerse exactamente `"© 2026 EKO Labs. Todos los derechos reservados."` con contraste legible sobre el fondo oscuro.

## Restricciones Técnicas y Stack
- HTML5 semántico: `<footer>` y `<nav aria-label="Navegación secundaria">`.
- Tipografía fluida CSS: `font-size: clamp(1.75rem, 4vw, 3rem)` en el titular H2 `"Let's build something that moves you forward."` para mantener legibilidad óptima sin cortes de palabra incómodos ni desbordamiento horizontal en `360px`.
- Verificación E2E en Playwright (`test/hu-ekolabs-06.spec.js`) cubriendo los 4 escenarios Gherkin.
