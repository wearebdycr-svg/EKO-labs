# Fase 5 — Contexto y Especificación (HU-EKOLabs-04)

**Fase:** 5 — Casos de Estudio / Resultados Diseñados
**ID y Título:** `HU-EKOLabs-04: Casos de Estudio / Resultados Diseñados`
**Estado:** Decisiones cerradas (`/gsd-discuss-phase 5`)

## Decisiones Locked (`/gsd-discuss-phase 5`)

### 1. Visuales 3D en Relación de Aspecto 16:10 (`src/assets/`)
- Se generarán **3 assets WebP dedicados en relación de aspecto 16:10** con estética dark-mode (`#0B0B14`, acentos cian `#22D3EE` y magenta `#D946EF`) almacenados en `src/assets/`:
  - **Tarjeta 1:** `src/assets/project-saas.webp` — Visual 3D de capas apiladas (arquitectura/dashboard SaaS).
  - **Tarjeta 2:** `src/assets/project-ecommerce.webp` — Visual 3D de cápsula luminosa (comercio digital de alto rendimiento).
  - **Tarjeta 3:** `src/assets/project-mobile.webp` — Visual 3D de capas apiladas (app móvil de servicios).
- Cada imagen usará `loading="lazy"`, `decoding="async"`, `alt` descriptivo para accesibilidad y SEO, y estará contenida en un wrapper superior con `aspect-ratio: 16 / 10` y `overflow: hidden` para garantizar que el zoom en `:hover` no desborde los bordes redondeados de la tarjeta.

### 2. Interacción y Naturaleza de las Tarjetas
- Las 3 tarjetas de `#proyectos` serán **informativas estáticas** (sin enlaces ni botones de acción adicionales), manteniendo el foco en la calidad visual y los resultados.
- Al hacer `:hover` sobre cualquiera de las 3 tarjetas, la imagen interna aplicará una transición suave (`transform: scale(1.03); transition: transform 300ms ease`) sin desbordar los bordes redondeados del contenedor (`overflow: hidden`).

### 3. Copywriting de las Descripciones (2–3 Líneas Orientadas a Resultados)
- Se redactará copy conciso de **2–3 líneas** por tarjeta, alineado al tono de EKO Labs y enfocado en resultados y métricas representativas:
  - **Tarjeta 1 (`SOFTWARE A MEDIDA · SAAS` — `Plataforma SaaS B2B`):** Enfoque en optimización operativa, automatización de flujos y métricas de rendimiento en tiempo real.
  - **Tarjeta 2 (`DESARROLLO WEB · E-COMMERCE` — `Comercio digital`):** Enfoque en incremento de tasa de conversión, checkout ágil y velocidad de carga optimizada.
  - **Tarjeta 3 (`APP MÓVIL · UX/UI` — `Aplicación de servicios`):** Enfoque en experiencia móvil fluida para usuarios finales, retención y arquitectura intuitiva.

### 4. Layout CSS Grid, Responsividad y Caso de Borde
- **Escritorio (`>= 1024px`, verificado en `1440px`):** `grid-template-columns: repeat(3, 1fr)` con `align-items: stretch` para garantizar simetría de alturas entre las 3 tarjetas, textos alineados a la izquierda y crecimiento flexible compartido si una descripción supera las 3 líneas.
- **Tablet (`768px`) y Móvil (`375px`):** `grid-template-columns: 1fr`, ancho máximo `100%` y separación vertical `gap: 24px`, manteniendo intacta la relación de aspecto `16:10` de las imágenes superiores y sin desbordamiento horizontal.

## Historia de Usuario
Como prospecto evaluando proveedores digitales, quiero revisar ejemplos concretos de proyectos desarrollados por EKO Labs, para comprobar la calidad de ejecución y los resultados obtenidos en distintos tipos de productos.

## Contrato de UI y Copywriting
- **Sección destino:** `#proyectos`
- **Etiqueta superior:** `"PORTAFOLIO & CASOS DE ÉXITO"`
- **Titular (`<h2>`):** `"Resultados diseñados con estrategia y código"`
- **Subtítulo:** `"Casos reales donde combinamos diseño centrado en el usuario e ingeniería robusta."`
- **Grid de 3 Tarjetas de Proyecto:**
  1. **Tarjeta 1:** Visual 3D de capas apiladas (`project-saas.webp`), categoría `"SOFTWARE A MEDIDA · SAAS"`, título `"Plataforma SaaS B2B"`, descripción de optimización operativa y métricas de rendimiento.
  2. **Tarjeta 2:** Visual 3D de cápsula luminosa (`project-ecommerce.webp`), categoría `"DESARROLLO WEB · E-COMMERCE"`, título `"Comercio digital"`, descripción de incremento en tasa de conversión y velocidad de carga.
  3. **Tarjeta 3:** Visual 3D de capas apiladas (`project-mobile.webp`), categoría `"APP MÓVIL · UX/UI"`, título `"Aplicación de servicios"`, descripción de experiencia móvil fluida para usuarios finales.

## Criterios de Aceptación (Gherkin)
1. **Escenario 1 (Estado inicial de tarjetas de proyectos):**
   - *Dado* que el usuario llega a la sección `#proyectos` en escritorio (`>= 1024px`),
   - *Cuando* se carga el bloque,
   - *Entonces* se deben presentar 3 tarjetas de igual ancho (`grid-template-columns: repeat(3, 1fr)`) con altura uniforme, contenedor superior de imagen de relación de aspecto `16:10` y textos alineados a la izquierda.
2. **Escenario 2 (Adaptabilidad en pantallas medianas y pequeñas):**
   - *Dado* que el ancho de pantalla se reduce a `768px` (tablet) o `375px` (móvil),
   - *Cuando* se ajusta el layout,
   - *Entonces* las tarjetas deben pasar a 1 columna (`1fr`) con un ancho máximo de `100%` y separación vertical de `24px`, manteniendo proporciones intactas en las imágenes superiores.
3. **Escenario 3 (Longitud máxima de textos en tarjetas - Caso de borde):**
   - *Dado* que se actualizan los textos descriptivos de las tarjetas en el futuro,
   - *Cuando* una descripción supere las 3 líneas de texto en escritorio,
   - *Entonces* el contenedor de tarjeta debe crecer de manera flexible en altura compartida dentro de la fila CSS Grid para evitar que los bordes inferiores de las 3 tarjetas queden desnivelados.
4. **Escenario 4 (Interacción visual en hover):**
   - *Dado* que el usuario sitúa el cursor sobre cualquiera de las 3 tarjetas de proyecto,
   - *Cuando* se activa el estado `:hover`,
   - *Entonces* la imagen interna debe aplicar una transición suave (`transform: scale(1.03); transition: 300ms ease`) sin desbordar los bordes redondeados de la tarjeta (`overflow: hidden`).

## Restricciones Técnicas y Stack
- CSS Grid con alineación `align-items: stretch` para garantizar simetría de alturas entre tarjetas.
- Imágenes optimizadas con atributo `alt` descriptivo para accesibilidad y SEO.
