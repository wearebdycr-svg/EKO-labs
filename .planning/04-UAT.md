# UAT — Fase 4: Metodología de Trabajo y Stack Tecnológico (`HU-EKOLabs-03`)

**Estado:** `passed`
**Inicio:** 2026-11-23
**Origen:** [04-SUMMARY.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/04-SUMMARY.md), [04-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/04-CONTEXT.md), [04-UI-SPEC.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/04-UI-SPEC.md)

## Casos de Prueba

| # | Prueba | Estado | Notas |
|---|---|---|---|
| 1 | **Escritorio (`>= 1024px`) — Estructura 40%/60% sticky y 4 pasos (`01`–`04`):** Al navegar a `#proceso` en escritorio (`>= 1024px`), se muestra la columna izquierda (`40%`) fija (`sticky` bajo el navbar al hacer scroll) con `"NUESTRO PROCESO"`, H2 `"De la idea al lanzamiento, sin improvisaciones."` y párrafo descriptivo, junto a la columna derecha (`60%`) con los 4 pasos numerados (`01`–`04`) separados por líneas divisoras sutiles | `passed` | Confirmado por el usuario |
| 2 | **Escritorio (`>= 1024px`) — Franja de 9 tecnologías centrada:** Bajo la etiqueta `"TECNOLOGÍAS CON LAS QUE CONSTRUIMOS"`, las 9 píldoras (`Figma`, `React`, `Next.js`, `Node.js`, `TypeScript`, `Flutter`, `Python`, `AWS`, `OpenAI`) con su ícono SVG se alinean en una sola fila horizontal centrada sin saltar de línea desordenadamente | `passed` | Confirmado por el usuario |
| 3 | **Móvil (`<= 640px`, ej. `360px`) — Wrapping centrado sin scroll horizontal:** Las 9 píldoras tecnológicas se envuelven automáticamente en múltiples filas centradas (`gap: 10px`), mantienen área táctil legible y no generan scroll horizontal en la página | `passed` | Confirmado por el usuario |
| 4 | **Lecturabilidad y contraste (`360px` a `1920px`):** Los textos descriptivos de las 4 fases, la introducción y las píldoras sobre el fondo oscuro se leen con claridad y contraste cómodo (WCAG AA `>= 4.5:1`) | `passed` | Confirmado por el usuario |
