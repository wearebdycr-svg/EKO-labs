# EKO Labs — Landing Page (HU-EKOLabs-01)

## Qué es
Sitio web oficial de **EKO Labs**, estudio de desarrollo digital especializado en UX/UI y software a medida. Su promesa de valor es acelerar el crecimiento de los negocios construyendo su ecosistema digital: desde plataformas web de alto rendimiento hasta aplicaciones móviles y software a medida.

## Pilares comerciales
1. **Desarrollo Web Estratégico**: Landing pages, sitios corporativos y plataformas e-commerce enfocadas en rendimiento, velocidad y conversión.
2. **Aplicaciones Móviles**: Apps nativas o multiplataforma para llevar ideas y servicios directamente al bolsillo de los usuarios.
3. **Software a Medida y Arquitectura**: Paneles administrativos, arquitecturas escalables y herramientas digitales personalizadas para operaciones complejas.
4. **Consultoría UX/UI e Innovación**: Análisis de flujos de venta, prototipado interactivo para validar ideas antes de programar e integración de Inteligencia Artificial.

## Alcance inicial
Implementación de **HU-EKOLabs-01: Navegación Global y Hero Section (Propuesta de Valor)** con sus secciones ancla mínimas (incluyendo `#servicios` y `#contacto`) para garantizar la navegación suave y la verificación E2E completa.

## Restricciones técnicas y de arquitectura
- **Stack ligero sin dependencias innecesarias**: HTML5 semántico, CSS Grid/Flexbox con variables CSS y JavaScript Vanilla.
- **Paleta dark**: Fondo `#0B0B14`, acento primario cian `#22D3EE`, acento magenta `#D946EF`.
- **Prohibido**: Uso de librerías pesadas para scroll o menú móvil.
- **Pruebas automatizadas**: Playwright verificando viewports `360x800`, `768x1024` y `1440x900`.

## Estado Actual (`v1.1`)
- **Versión entregada:** `v1.1` — Alineación de Marca, Logotipo, Tipografía y Activos (Fases 8–10 archivadas en [v1.1-ROADMAP.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/milestones/v1.1-ROADMAP.md) y [v1.1-REQUIREMENTS.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/milestones/v1.1-REQUIREMENTS.md)).
- **Identidad y UI Kit:** Logotipo oficial (`eko-emblem.png`), favicons (`favicon-32.png`, `favicon-64.png`, `apple-touch-icon.png`), tipografía (`Space Grotesk`, `Inter`, `IBM Plex Mono`), paleta `#17162F` / `#111129` / `#1C1C39`, botones e inputs de `54px`, cristal esmerilado (`blur(24px)`) e imágenes `#proyectos` + `hero-3d.svg` alineadas.
- **Calidad:** `89 passed`, `31 skipped` (skips por viewport), `0 failed` en Playwright (`test/hu-ekolabs-01.spec.js` – `10-assets.spec.js`).

<details>
<summary>Estado anterior (v1.0)</summary>

- **Versión entregada:** `v1.0` (Fases 1–7 completadas, auditadas en [v1.0-MILESTONE-AUDIT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/v1.0-MILESTONE-AUDIT.md) y archivadas en [v1.0-ROADMAP.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/milestones/v1.0-ROADMAP.md)).
- **Cobertura funcional:** Navbar global y Hero (`HU-EKOLabs-01`), Bento Grid `#servicios` (`HU-EKOLabs-02`), Proceso y Stack `#proceso` (`HU-EKOLabs-03`), Casos de Estudio `#proyectos` (`HU-EKOLabs-04`), Formulario `#contacto` (`HU-EKOLabs-05`), Pre-Footer `#cierre` y Footer institucional (`HU-EKOLabs-06`).
- **Calidad:** `59 passed`, `31 skipped` (skips por viewport), `0 failed` en Playwright (`test/hu-ekolabs-01.spec.js` – `06.spec.js`).

</details>

## Próximo Hito
- Por definir con `/gsd-new-milestone` (p. ej. integración de backend real para `POST /api/contact`, contenido ampliado de `#nosotros` y `#faq`).
