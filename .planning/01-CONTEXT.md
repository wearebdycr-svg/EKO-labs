# Fase 1 — Contexto y Decisiones de Implementación

**Fase:** 1 — Estructura Base, Design Tokens y Navegación Global + Hero (HU-EKOLabs-01)
**Estado:** Decisiones cerradas (`/gsd-discuss-phase 1`)

## Decisiones Locked

### 1. Recurso Visual 3D y Resiliencia (Escenario 4)
- Se creará un asset visual 3D abstracto luminoso (toroide/anillo de cristal azul/violeta) en `src/assets/hero-3d.svg` (o PNG) cargado mediante un elemento `<img>` dentro del contenedor derecho con `border-radius: 24px` y `min-height: 320px`.
- En `src/scripts/main.js`, un controlador multimedia escuchará el evento `error` de la imagen **y** un temporizador de `3000ms` (`setTimeout`). Si la imagen no ha completado su carga (`!img.complete || img.naturalWidth === 0`) antes de los `3000ms` o dispara `error`, el contenedor activará la clase de respaldo (ej. `.hero-visual--fallback`), ocultando la imagen rota y mostrando un degradado radial oscuro de respaldo manteniendo `min-height: 320px` y la alineación intacta de la columna izquierda.

### 2. Estructura de Secciones y Anclas (Escenario 2)
- Debajo del Hero (`<header>` + `<section id="hero">`), la página incluirá:
  - `#servicios`: Los 4 pilares comerciales de EKO Labs (Desarrollo Web Estratégico, Aplicaciones Móviles, Software a Medida y Arquitectura, Consultoría UX/UI e Innovación).
  - Anclas ligeras para `#proyectos`, `#proceso`, `#nosotros`, `#faq` para que todos los enlaces del Navbar naveguen correctamente.
  - `#contacto`: Sección destino de `"Cotizar proyecto →"` y `"Iniciar proyecto ↗"` con formulario visible en pantalla.
- Navegación por anclas con `scroll-behavior: smooth` en CSS y manejo Vanilla JS ligero para cerrar el menú móvil al seleccionar un enlace.

### 3. Tipografía y Cero Dependencias Externas
- Se utilizará un stack de fuentes del sistema modernas (`system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`) sin peticiones externas a Google Fonts ni CDNs.
- CSS Grid/Flexbox con variables CSS para la paleta `#0B0B14`, `#22D3EE` (cian), `#D946EF` (magenta).
- Cero librerías JS para scroll o menú móvil.

### 4. Accesibilidad y Móvil (Escenario 3)
- En viewport móvil (`360px`+), el Hero se apila en 1 columna y el menú se colapsa en un botón hamburguesa accesible (`aria-expanded`, `aria-controls`, `aria-label`).
- `overflow-x: hidden` en `html, body` y layout sin desbordamiento horizontal.
