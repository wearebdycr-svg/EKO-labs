---
phase: 02-e2e-playwright
plan: 01
type: execute
wave: 1
depends_on: []
files_modified:
  - package.json
  - test/serve.js
  - playwright.config.js
  - test/hu-ekolabs-01.spec.js
autonomous: true
requirements:
  - REQ-01
  - REQ-02
  - REQ-03
  - REQ-04
  - REQ-05

estimate:
  tokens: 24000
  raw_tokens: 18000
  tasks: 3
  confidence: low

must_haves:
  truths:
    - "On desktop (1440x900), Navbar and 2-column Hero (h1, subtitle, 'Cotizar proyecto →', 'Explorar soluciones ⌄', .hero-visual) render side-by-side above the fold (y + height <= 900)"
    - "Clicking 'Cotizar proyecto →' or 'Iniciar proyecto ↗' triggers smooth scrolling (scroll-behavior: smooth) to #contacto and leaves #contact-form visible in the viewport"
    - "On mobile (360x800), Hero stacks into 1 column, #nav-toggle is visible and toggles aria-expanded/Escape-close on #nav-menu, and zero horizontal overflow (scrollWidth <= innerWidth) holds on both 360x800 and 768x1024"
    - "When hero-3d.svg fails (abort/500) or exceeds 3000ms load time, .hero-visual receives .hero-visual--fallback, maintains min-height >= 320px, and preserves left-column alignment"
    - "npx playwright test passes 100% across all 3 viewport projects (360x800, 768x1024, 1440x900)"
  artifacts:
    - path: "package.json"
      provides: "Playwright devDependency and npm test script"
      contains: "@playwright/test"
    - path: "test/serve.js"
      provides: "Zero-dependency Node HTTP static server serving src/ on 127.0.0.1:4173"
    - path: "playwright.config.js"
      provides: "Playwright config with webServer and 360x800, 768x1024, 1440x900 viewport projects"
    - path: "test/hu-ekolabs-01.spec.js"
      provides: "Automated E2E test suite covering all 4 Gherkin scenarios of HU-EKOLabs-01"
  key_links:
    - from: "playwright.config.js"
      to: "test/serve.js"
      via: "webServer.command invoking node test/serve.js on http://127.0.0.1:4173"
    - from: "test/serve.js"
      to: "src/index.html"
      via: "Static file serving rooted at src/ with MIME types for .html, .css, .js, .svg"
    - from: "test/hu-ekolabs-01.spec.js"
      to: "src/scripts/main.js"
      via: "DOM assertions on #nav-toggle, #nav-menu, #contacto, #contact-form, and .hero-visual--fallback"
---

<objective>
Configure Playwright with a zero-dependency local static server and implement the full E2E test suite for HU-EKOLabs-01 across mobile (`360x800`), tablet (`768x1024`), and desktop (`1440x900`).

Purpose: Verify every functional, responsive, accessibility, smooth-scroll, and 3D-resilience requirement of Phase 1 (`REQ-01` through `REQ-05`) with automated browser assertions.
Output: `package.json` updated with `@playwright/test` and `"test": "playwright test"`, `test/serve.js`, `playwright.config.js`, `test/hu-ekolabs-01.spec.js`, and a passing Playwright test run across all 3 viewports.
</objective>

<execution_context>
@~/.gemini/antigravity/gsd-core/workflows/execute-plan.md
@~/.gemini/antigravity/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/ROADMAP.md
@.planning/REQUIREMENTS.md
@.planning/01-SUMMARY.md
@package.json
@src/index.html
@src/styles/main.css
@src/scripts/main.js
</context>

<tasks>

<task type="tracer">
  <name>Task 1: Install Playwright, add test script, and wire zero-dependency static server + viewport config</name>
  <files>package.json, test/serve.js, playwright.config.js</files>
  <action>
    1. Install `@playwright/test` as a devDependency (`npm install -D @playwright/test`) and ensure Chromium is installed (`npx playwright install chromium`).
    2. Update `package.json` `"scripts"` to set `"test": "playwright test"`.
    3. Create `test/serve.js` using only Node built-in modules (`http`, `fs`, `path`):
       - Serve files rooted strictly inside `path.resolve(__dirname, '..', 'src')` on `127.0.0.1` and `Number(process.env.PORT) || 4173`.
       - Map `/` to `/index.html`, strip query strings, normalize the path with `path.posix.normalize`, and reject any resolved path outside the `src/` root with `403` to prevent path traversal.
       - Return accurate `Content-Type` headers for `.html` (`text/html; charset=utf-8`), `.css` (`text/css; charset=utf-8`), `.js` (`application/javascript; charset=utf-8`), `.svg` (`image/svg+xml`), `.png` (`image/png`), and `.json` (`application/json`).
       - Return `404` when a file does not exist or is a directory.
    4. Create `playwright.config.js` using `defineConfig` from `@playwright/test`:
       - Set `testDir: './test'`, `fullyParallel: true`, `retries: process.env.CI ? 2 : 0`, `reporter: 'list'`.
       - Configure `use: { baseURL: 'http://127.0.0.1:4173', trace: 'on-first-retry' }`.
       - Configure `webServer`: `command: 'node test/serve.js'`, `url: 'http://127.0.0.1:4173'`, `reuseExistingServer: !process.env.CI`, `timeout: 10000`.
       - Configure 3 Chromium `projects`:
         - `mobile-360` with `viewport: { width: 360, height: 800 }`
         - `tablet-768` with `viewport: { width: 768, height: 1024 }`
         - `desktop-1440` with `viewport: { width: 1440, height: 900 }`
  </action>
  <verify>
    <automated>node --check test/serve.js && node --check playwright.config.js && node -e "const pkg = require('./package.json'); if (!pkg.devDependencies['@playwright/test'] || pkg.scripts.test !== 'playwright test') process.exit(1);"</automated>
  </verify>
  <done>`@playwright/test` and Chromium are installed, `package.json` has `"test": "playwright test"`, `test/serve.js` serves `src/` on `127.0.0.1:4173`, and `playwright.config.js` defines `mobile-360`, `tablet-768`, and `desktop-1440` projects.</done>
</task>

<task type="auto">
  <name>Task 2: Implement Playwright E2E suite in test/hu-ekolabs-01.spec.js for all 4 Gherkin scenarios</name>
  <files>test/hu-ekolabs-01.spec.js</files>
  <action>
    Create `test/hu-ekolabs-01.spec.js` importing `{ test, expect }` from `@playwright/test` and covering all 4 Gherkin scenarios of `HU-EKOLabs-01` across the configured viewport projects (`360x800`, `768x1024`, `1440x900`):

    1. **Escenario 1 — Escritorio >= 1024px (`desktop-1440` / `1440x900`, REQ-01, REQ-02):**
       - Skip on viewports with `width < 1024` using `test.skip(viewport.width < 1024, 'Desktop-only above-the-fold 2-column check')`.
       - Verify `.site-header` / `nav[aria-label="Navegación principal"]` is visible with brand `"EKO Labs"`, the 5 nav links (`Servicios`, `Proyectos`, `Proceso`, `Nosotros`, `FAQ`), and `"Iniciar proyecto ↗"`.
       - Verify Hero elements are visible: `h1` (`"Estudio de desarrollo e innovación digital"`), `.hero__subtitle`, `"Cotizar proyecto →"`, `"Explorar soluciones ⌄"`, and `.hero-visual` + `#hero-3d-img` (`naturalWidth > 0`).
       - Verify 2-column side-by-side layout and above-the-fold fit: read `boundingBox()` of `.site-header`, `.hero__content`, and `.hero-visual`; assert `visualBox.x > contentBox.x`, `Math.abs(visualBox.y - contentBox.y) < 120`, and `Math.max(contentBox.y + contentBox.height, visualBox.y + visualBox.height) <= 900`.

    2. **Escenario 2 — Navegación por anclas (REQ-03):**
       - Run on all 3 viewports (`360x800`, `768x1024`, `1440x900`).
       - Verify `getComputedStyle(document.documentElement).scrollBehavior === 'smooth'`.
       - Click `"Cotizar proyecto →"` (`a.btn--cyan[href="#contacto"]`) and assert `#contacto` and `#contact-form` become visible in the viewport (`expect(page.locator('#contact-form')).toBeInViewport()`).
       - Reload (or scroll back to top), then test `"Iniciar proyecto ↗"` (`a.nav-cta[href="#contacto"]`): on viewports `< 1024px` where `#nav-toggle` is visible, click `#nav-toggle` first so `#nav-menu` opens (`aria-expanded="true"`), then click `"Iniciar proyecto ↗"`; assert `#contact-form` is in the viewport (`toBeInViewport()`), and on mobile/tablet assert `#nav-toggle` returns to `aria-expanded="false"`.

    3. **Escenario 3 — Adaptabilidad móvil `360x800` y tablet `768x1024` (REQ-01, REQ-04):**
       - On all viewports, verify zero horizontal overflow: `page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)` is `true`.
       - On `360x800` (`viewport.width === 360`), verify Hero stacks into 1 column: `visualBox.y >= contentBox.y + contentBox.height - 2` and `Math.abs(visualBox.x - contentBox.x) <= 20`.
       - On `< 1024px` (`360x800` and `768x1024`), verify `#nav-toggle` is visible with `aria-expanded="false"` and `aria-controls="nav-menu"`, clicking `#nav-toggle` sets `aria-expanded="true"` and adds `.is-open` to `#nav-menu`, and pressing `Escape` closes the menu (`aria-expanded="false"`, `#nav-menu` loses `.is-open`).

    4. **Escenario 4 — Resiliencia del recurso 3D ante fallo y timeout > 3000ms (REQ-05):**
       - **Subcase A (Network error / HTTP 500):** Register `page.route('**/assets/hero-3d.svg', route => route.fulfill({ status: 500, body: 'Error' }))` before `page.goto('/')`. Assert `.hero-visual` has class `hero-visual--fallback`, `#hero-3d-img` has `aria-hidden="true"`, `.hero-visual` bounding box height is `>= 320` (and `getComputedStyle` `minHeight === '320px'`), and `.hero__content` alignment is intact (`contentBox.x >= 0` and on desktop `contentBox.x < visualBox.x`, on mobile `contentBox.y + contentBox.height <= visualBox.y + 2`).
       - **Subcase B (Timeout > 3000ms):** Install fake clock with `await page.clock.install()` before `page.goto('/')`, intercept `**/assets/hero-3d.svg` with a pending promise (or `setTimeout` > 3500ms without fulfilling before check) so the image remains incomplete while `DOMContentLoaded` runs `initHeroVisualResilience()`. Advance the clock by `3100ms` via `await page.clock.runFor(3100)` (or wait `> 3100ms` if real timer is used—prefer `page.clock.install()` + `runFor(3100)` for speed, or fallback to real wait if `page.clock` interferes with route). Assert `.hero-visual` has class `hero-visual--fallback`, `min-height >= 320px`, and `.hero__content` alignment remains unbroken.
  </action>
  <verify>
    <automated>node --check test/hu-ekolabs-01.spec.js && npx playwright test --list</automated>
  </verify>
  <done>`test/hu-ekolabs-01.spec.js` passes syntax check and `npx playwright test --list` discovers all 4 scenario test cases across `mobile-360`, `tablet-768`, and `desktop-1440`.</done>
</task>

<task type="auto">
  <name>Task 3: Execute Playwright E2E suite across all 3 viewports and verify 100% green</name>
  <files>test/hu-ekolabs-01.spec.js</files>
  <action>
    Run `npm test` (`npx playwright test`) to execute the full suite against `node test/serve.js` across `mobile-360` (`360x800`), `tablet-768` (`768x1024`), and `desktop-1440` (`1440x900`).
    If any assertion fails due to selector, timing (e.g., smooth-scroll completion before `toBeInViewport()`, or `page.clock` interaction with `route`), fix the test timing/assertion in `test/hu-ekolabs-01.spec.js` without weakening any requirement from `REQUIREMENTS.md` and re-run `npm test` until 100% of tests pass with 0 failures.
  </action>
  <verify>
    <automated>npm test</automated>
  </verify>
  <done>`npm test` (`npx playwright test`) exits with code `0` and all tests pass across `360x800`, `768x1024`, and `1440x900`.</done>
</task>

</tasks>

<threat_model>
## Trust Boundaries

| Boundary | Description |
|----------|-------------|
| Local test server (`test/serve.js`) → Host filesystem | HTTP request paths from Playwright browser map to files under `src/` |
| npm registry → Local `node_modules/` | Installing `@playwright/test` and Chromium browser binaries |

## STRIDE Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation Plan |
|-----------|----------|-----------|----------|-------------|-----------------|
| T-02-01 | Information Disclosure / Path Traversal | `test/serve.js` | medium | mitigate | Bind strictly to `127.0.0.1` and normalize/resolve request paths against `path.resolve(__dirname, '..', 'src')`, returning HTTP 403 for any path escaping `src/` |
| T-02-SC | Tampering | `npm install -D @playwright/test` | high | mitigate | Official `@playwright/test` package from npm; verify `package-lock.json` integrity and run only in devDependencies |
</threat_model>

<verification>
1. `node --check test/serve.js && node --check playwright.config.js && node --check test/hu-ekolabs-01.spec.js` exits `0`.
2. `npx playwright test --list` lists tests for `mobile-360`, `tablet-768`, and `desktop-1440`.
3. `npm test` (`npx playwright test`) passes 100% across all 3 viewports (`360x800`, `768x1024`, `1440x900`).
</verification>

<success_criteria>
- `@playwright/test` installed in `package.json` devDependencies with `"test": "playwright test"`.
- `test/serve.js` serves `src/` locally with zero extra npm dependencies.
- `playwright.config.js` configures `360x800`, `768x1024`, and `1440x900` viewport projects and `webServer`.
- `test/hu-ekolabs-01.spec.js` automates all 4 Gherkin scenarios (`Escenario 1` through `Escenario 4`) and passes 100% on `npm test`.
</success_criteria>

<output>
Create `.planning/02-SUMMARY.md` when done.
</output>
