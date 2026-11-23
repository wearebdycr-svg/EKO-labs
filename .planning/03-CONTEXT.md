# Fase 3 — Contexto y Especificación (HU-EKOLabs-02)

**Fase:** 3 — Bento Grid de Pilares Comerciales (Ecosistema Digital)
**ID y Título:** `HU-EKOLabs-02: Bento Grid de Pilares Comerciales (Ecosistema Digital)`
**Estado:** Decisiones cerradas (`/gsd-discuss-phase 3`)

## Decisiones Locked (`/gsd-discuss-phase 3`)

### 1. Mockups WebP y Carga Diferida (`loading="lazy"`)
- Se generarán **assets WebP reales** con estética dark-mode (`#0B0B14`, acentos cian `#22D3EE` y magenta `#D946EF`) almacenados en `src/assets/` para:
  - Tarjeta 01: Mockup de laptop y móvil (`src/assets/mockup-web.webp`).
  - Tarjeta 02: Mockup de smartphone con interfaz UI (`src/assets/mockup-mobile.webp`).
  - Tarjeta 03: Visual de capas 3D apiladas (`src/assets/mockup-ux-layers.webp`).
- Todas las imágenes usarán `loading="lazy"`, `decoding="async"`, `alt` descriptivo y dimensiones explícitas (`width`/`height`) o `aspect-ratio` para evitar layout shifts y no recortar los mockups en móvil.

### 2. Tarjeta 05 ("Soluciones con IA") y Selector `#contact-type`
- Las **5 tarjetas** (01 a 05) incluirán el botón circular `"↗"` con `aria-label` descriptivo (ej. `"Cotizar Soluciones con IA"`).
- Se agregará la opción `<option value="Soluciones con IA">Soluciones con IA</option>` dentro de `<select id="contact-type" name="projectType">` en `#contacto`, de modo que cada una de las 5 tarjetas preseleccione su pilar correspondiente al hacer clic en `"↗"`.

### 3. Breakpoints con `grid-template-areas` (CSS Grid Nativo)
- **Móvil (`< 768px`, verificado en `360px`):** `grid-template-columns: 1fr`, `gap: 20px`, orden numérico `01` → `05` usando `grid-template-areas` (`"card1" "card2" "card3" "card4" "card5"`).
- **Tablet (`768px` – `1199px`, verificado en `768px`):** Grid de **2 columnas** (`1fr 1fr`, `gap: 20px`) con `grid-template-areas`:
  - Fila 1: `"card1 card1"` (Tarjeta 01 ancha ocupando 2 columnas)
  - Fila 2: `"card2 card3"`
  - Fila 3: `"card4 card5"`
- **Escritorio (`>= 1200px`, verificado en `1280px` y `1440px`):** Grid de **2 filas asimétricas** (`gap: 20px`) usando `grid-template-areas` sobre una retícula de columnas fraccionarias (ej. `20` o `100` columnas, o sub-tracks equivalentes a `60% / 40%` en fila 1 y `45% / 30% / 25%` en fila 2: `12fr 8fr` vs `9fr 6fr 5fr` → usando `grid-template-columns: 45fr 15fr 15fr 25fr` o `9fr 3fr 3fr 5fr`, donde:
  - Fila 1: `card1` = `9fr + 3fr` = `12fr` (`60%`), `card2` = `3fr + 5fr` = `8fr` (`40%`) → `"card1 card1 card2 card2"`
  - Fila 2: `card3` = `9fr` (`45%`), `card4` = `3fr + 3fr` = `6fr` (`30%`), `card5` = `5fr` (`25%`) → `"card3 card4 card4 card5"`).
  *(Nota: `9 + 3 + 3 + 5 = 20` tracks exactos: `12/20 = 60%`, `8/20 = 40%`, `9/20 = 45%`, `6/20 = 30%`, `5/20 = 25%` en CSS Grid nativo puro con `grid-template-areas` sin hacks).*

### 4. Interacción, Foco y Accesibilidad (Escenarios 2 y 4)
- **Solo el botón circular `"↗"`** es el elemento interactivo (`<button type="button" class="bento-card__cta" data-project="..." aria-label="Cotizar ...">↗</button>` o `<a href="#contacto" ...>`).
- La tarjeta (`.bento-card`) resalta su borde con `border-color: rgba(34, 211, 238, 0.5)` tanto en `:hover` como en `:focus-within` (cuando el botón `"↗"` recibe foco por teclado `Tab`).
- Al hacer clic en `"↗"`, `src/scripts/main.js` desplaza suavemente hacia `#contacto`, preselecciona el valor correspondiente en `#contact-type` y opcionalmente enfoca el formulario para continuidad accesible.

## Historia de Usuario
Como empresario o tomador de decisiones, quiero explorar los pilares de servicios de EKO Labs organizados en una cuadrícula visual (Bento Grid), para identificar rápidamente qué solución tecnológica cubre las necesidades de mi empresa.

## Contexto del Producto
EKO Labs es una empresa de desarrollo digital que realiza UX/UI y software a medida, con la Promesa de Valor de acelerar el crecimiento de los negocios construyendo su ecosistema digital, desde plataformas web de alto rendimiento hasta aplicaciones móviles y software a medida. Sus pilares comerciales son:
1. Desarrollo Web Estratégico
2. Aplicaciones Móviles
3. Software a Medida y Arquitectura
4. Consultoría UX/UI e Innovación (complementado visualmente en la retícula con capacidades de IA)

## Contrato de UI y Copywriting
- **Sección destino:** `#servicios`
- **Titular de sección (`<h2>`):** `"El ecosistema digital de tu empresa, bajo un mismo techo"`
- **Subtítulo:** `"Diseñamos, desarrollamos y escalamos productos digitales de alto impacto enfocándonos en resultados medibles."`

### Tarjetas del Bento Grid
1. **Tarjeta 1 (Ancha - Fila 1 Izquierda)**
   - **Badge:** `"01 · WEB & E-COMMERCE"`
   - **Título:** `"Desarrollo Web Estratégico"`
   - **Descripción:** Sobre landing pages, sitios corporativos y e-commerce enfocados en conversión.
   - **Visual:** Mockup de laptop y móvil (WebP, `loading="lazy"`).
   - **Etiquetas:** `"Landing Pages"`, `"E-Commerce"`, `"Web Apps"`
   - **Acción:** Botón circular `"↗"` (aria-label descriptivo, ej. `"Cotizar Desarrollo Web Estratégico"`).

2. **Tarjeta 2 (Fila 1 Derecha)**
   - **Badge:** `"02 · APPS MÓVILES"`
   - **Título:** `"Aplicaciones Móviles"`
   - **Descripción:** Sobre apps nativas y multiplataforma.
   - **Visual:** Mockup de smartphone con interfaz UI (WebP, `loading="lazy"`).
   - **Acción:** Botón circular `"↗"`.

3. **Tarjeta 3 (Ancha - Fila 2 Izquierda)**
   - **Badge:** `"03 · DISEÑO & PRODUCTO"`
   - **Título:** `"Consultoría UX/UI e Innovación"`
   - **Descripción:** Sobre flujos de venta, prototipado interactivo y validación.
   - **Visual:** Visual de capas 3D apiladas (WebP, `loading="lazy"`).
   - **Acción:** Botón circular `"↗"`.

4. **Tarjeta 4 (Fila 2 Centro)**
   - **Badge:** `"04 · INGENIERÍA"`
   - **Título:** `"Software a Medida y Arquitectura"`
   - **Descripción:** Sobre paneles administrativos y sistemas escalables.
   - **Etiquetas:** `"APIs"`, `"Dashboards"`, `"Cloud"`
   - **Acción:** Botón circular `"↗"`.

5. **Tarjeta 5 (Fila 2 Derecha)**
   - **Badge:** `"05 · AUTOMATIZACIÓN"`
   - **Título:** `"Soluciones con IA"`
   - **Descripción:** Sobre integración de inteligencia artificial en flujos operativos.
   - **Etiquetas:** `"Agentes IA"`, `"LLMs"`
   - **Acción:** Botón circular `"↗"` (asegurando consistencia de foco/accesibilidad y enlace al formulario si aplica).

## Criterios de Aceptación (Gherkin)
1. **Escenario 1 (Renderizado inicial de Bento Grid):**
   - *Dado* que el usuario se desplaza hasta la sección `#servicios` en escritorio (`>= 1200px`),
   - *Cuando* la sección entra en el viewport,
   - *Entonces* deben mostrarse exactamente 5 tarjetas distribuidas en 2 filas asimétricas (2 tarjetas en fila superior con proporción `60% / 40%` y 3 tarjetas en fila inferior con proporción `45% / 30% / 25%`) con separación uniforme (`gap: 20px`).

2. **Escenario 2 (Interacción con tarjeta de pilar comercial):**
   - *Dado* que el usuario hace clic en el botón `"↗"` de la tarjeta `"Desarrollo Web Estratégico"`,
   - *Cuando* se procesa la acción,
   - *Entonces* el sistema debe desplazarse al formulario de contacto (`#contacto`) y preseleccionar automáticamente la opción `"Desarrollo Web Estratégico"` en el campo selector `"Tipo de proyecto"`.

3. **Escenario 3 (Adaptación responsive en Tablet y Móvil):**
   - *Dado* que el ancho de pantalla es menor a `768px`,
   - *Cuando* se renderiza la sección `#servicios`,
   - *Entonces* todas las tarjetas del Bento Grid deben reorganizarse en una sola columna (`grid-template-columns: 1fr`) manteniendo el orden numérico del `01` al `05` sin recortar los mockups internos.

4. **Escenario 4 (Estado hover y accesibilidad):**
   - *Dado* que un usuario navega mediante teclado (`Tab`) o puntero sobre cualquiera de las 5 tarjetas,
   - *Cuando* la tarjeta recibe el foco,
   - *Entonces* el borde de la tarjeta debe resaltar con contraste visible (`border-color: rgba(34, 211, 238, 0.5)`) y el botón `"↗"` debe contar con atributo `aria-label` descriptivo (ej. `"Cotizar Desarrollo Web Estratégico"`).

## Restricciones Técnicas y Stack
- CSS Grid nativo con áreas nombradas (`grid-template-areas`) para reordenamiento limpio entre breakpoints (`360px`, `768px`, `1280px`).
- Optimización de imágenes de mockups en formato WebP con carga diferida (`loading="lazy"`).
- Mantener cero dependencias JS externas (Vanilla JS + HTML5 + CSS3).
