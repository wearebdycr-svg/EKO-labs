# UAT — Fase 3: Bento Grid de Pilares Comerciales (`HU-EKOLabs-02`)

**Estado:** `passed`
**Inicio:** 2026-11-23
**Origen:** [03-SUMMARY.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/03-SUMMARY.md), [03-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/03-CONTEXT.md), [03-UI-SPEC.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/03-UI-SPEC.md)

## Casos de Prueba

| # | Prueba | Estado | Notas |
|---|---|---|---|
| 1 | **Escritorio (`>= 1200px`) — Bento Grid asimétrico:** En `#servicios` se muestran el H2 (`"El ecosistema digital de tu empresa, bajo un mismo techo"`), subtítulo y exactamente 5 tarjetas en 2 filas asimétricas (`60% / 40%` arriba y `45% / 30% / 25%` abajo) con separación uniforme (`gap: 20px`) y mockups WebP visibles | `passed` | Confirmado por el usuario |
| 2 | **Interacción tarjeta → `#contacto`:** Al hacer clic en el botón `"↗"` de `"Desarrollo Web Estratégico"` (u otra tarjeta), la página se desplaza suavemente a `#contacto`, preselecciona automáticamente la opción correspondiente en `"Tipo de proyecto"` (`#contact-type`) y enfoca el selector | `passed` | Confirmado por el usuario |
| 3 | **Adaptación responsive (`< 768px` y Tablet `768px`):** En móvil (`< 768px`), las 5 tarjetas se reorganizan en 1 sola columna (`1fr`) en orden del `01` al `05` sin recortar los mockups WebP ni generar scroll horizontal; en tablet (`768px`), se distribuyen en 2 columnas (`card1` ancha arriba, `02+03`, `04+05`) | `passed` | Confirmado por el usuario |
| 4 | **Hover, foco por teclado y accesibilidad:** Al pasar el puntero o navegar con `Tab` hacia el botón `"↗"` de cualquiera de las 5 tarjetas, el borde de la tarjeta resalta con `rgba(34, 211, 238, 0.5)` y cada botón cuenta con `aria-label` descriptivo (`"Cotizar ..."`) | `passed` | Confirmado por el usuario tras reforzar contraste visual en hover/focus |
