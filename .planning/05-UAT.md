# UAT — Fase 5: Casos de Estudio / Resultados Diseñados (`HU-EKOLabs-04`)

**Estado:** `passed`
**Inicio:** 2026-11-23
**Origen:** [05-SUMMARY.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/05-SUMMARY.md), [05-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/05-CONTEXT.md), [05-UI-SPEC.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/05-UI-SPEC.md)

## Casos de Prueba

| # | Prueba | Estado | Notas |
|---|---|---|---|
| 1 | **Escritorio (`>= 1024px`) — Grid de 3 tarjetas iguales, `16:10` y textos a la izquierda:** Al llegar a `#proyectos` en escritorio, se muestra la etiqueta `"PORTAFOLIO & CASOS DE ÉXITO"`, el H2 `"Resultados diseñados con estrategia y código"`, el subtítulo y 3 tarjetas de igual ancho y altura con imagen superior `16:10` y textos alineados a la izquierda | `passed` | Confirmado por el usuario |
| 2 | **Tablet (`768px`) y Móvil (`375px`) — 1 columna y separación `24px`:** Al reducir el viewport a `768px` o `375px`, las 3 tarjetas pasan a 1 columna (`100%` de ancho), separación vertical de `24px`, proporciones `16:10` intactas y sin scroll horizontal | `passed` | Confirmado por el usuario |
| 3 | **Altura compartida ante textos largos (caso de borde):** Si una descripción supera las 3 líneas en escritorio, las 3 tarjetas de la fila crecen juntas manteniendo sus bordes inferiores perfectamente alineados | `passed` | Confirmado por el usuario |
| 4 | **Interacción `:hover` en imágenes:** Al pasar el cursor sobre cualquiera de las 3 tarjetas, la imagen hace zoom suave (`scale(1.03)`, `300ms ease`) sin desbordar los bordes redondeados | `passed` | Confirmado por el usuario |
