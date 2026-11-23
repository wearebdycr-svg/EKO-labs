# UAT — Fase 7: Cierre de Marca (Callout Final) y Footer Institucional (`HU-EKOLabs-06`)

**Estado:** `passed`
**Inicio:** 2026-11-23
**Origen:** [07-SUMMARY.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/07-SUMMARY.md), [07-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/07-CONTEXT.md), [07-UI-SPEC.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/07-UI-SPEC.md)

## Casos de Prueba

| # | Prueba | Estado | Notas |
|---|---|---|---|
| 1 | **Renderizado en escritorio (`>= 1024px`):** Al hacer scroll al final en escritorio, se muestra `"¿LISTO PARA EMPEZAR?"`, el titular `"Let's build something that moves you forward."` alineado a la izquierda y el subtítulo sobre una línea divisoria horizontal; debajo, la barra del Footer se distribuye en 3 áreas (Logo `"EKO Labs"`, navegación `"Servicios"`, `"Proyectos"`, `"Proceso"`, `"Nosotros"`, `"FAQ"` + botón magenta `"Iniciar proyecto ↗"`, y `"© 2026 EKO Labs. Todos los derechos reservados."`) sin desbordamiento | `passed` | Confirmado por el usuario |
| 2 | **Acción del botón CTA del Footer:** Al hacer clic en `"Iniciar proyecto ↗"` dentro del Footer, la página realiza desplazamiento suave hacia `#contacto` y coloca el foco activo (`focus()`) en el primer input `"Nombre"` (`#contact-name`) | `passed` | Confirmado por el usuario |
| 3 | **Adaptabilidad en móvil (`360px`):** En `360px` de ancho, el titular H2 escala fluidamente con `clamp(1.75rem, 4vw, 3rem)` sin desbordamiento horizontal, y los bloques del Footer se apilan verticalmente centrados con espaciado mínimo de `16px` entre bloques | `passed` | Confirmado por el usuario |
| 4 | **Verificación de copyright y contraste:** En el Footer se lee exactamente `"© 2026 EKO Labs. Todos los derechos reservados."` con contraste legible (`>= 4.5:1`) sobre el fondo oscuro | `passed` | Confirmado por el usuario |
