# UAT — Fase 1: EKO Labs (`HU-EKOLabs-01`)

**Estado:** `passed`
**Inicio:** 2026-11-23
**Origen:** [01-SUMMARY.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/01-SUMMARY.md), [REQUIREMENTS.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/REQUIREMENTS.md)

## Casos de Prueba

| # | Prueba | Estado | Notas |
|---|---|---|---|
| 1 | Escritorio (`>= 1024px`): Navbar (`EKO Labs`, 5 enlaces, `"Iniciar proyecto ↗"`) y Hero 2 columnas (`H1`, subtítulo, `"Cotizar proyecto →"`, `"Explorar soluciones ⌄"`, contenedor 3D `border-radius: 24px`) visibles *above the fold* | `passed` | Confirmado por el usuario |
| 2 | Navegación por anclas: Clic en `"Cotizar proyecto →"` o `"Iniciar proyecto ↗"` hace scroll suave hacia `#contacto` dejando el formulario visible | `passed` | Confirmado por el usuario |
| 3 | Móvil (`360px`): Hero en 1 columna, menú colapsado en botón hamburguesa accesible, sin desbordamiento horizontal | `passed` | Confirmado por el usuario |
| 4 | Resiliencia 3D: Al fallar o superar `3000ms`, el contenedor mantiene `min-height: 320px` con degradado radial oscuro sin romper la columna izquierda | `passed` | Confirmado por el usuario |
