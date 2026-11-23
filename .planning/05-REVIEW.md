---
phase: 05-casos-estudio
reviewed: 2026-11-23T21:26:30Z
depth: standard
files_reviewed: 6
files_reviewed_list:
  - src/index.html
  - src/styles/main.css
  - test/hu-ekolabs-04.spec.js
  - src/assets/project-saas.webp
  - src/assets/project-ecommerce.webp
  - src/assets/project-mobile.webp
findings:
  critical: 0
  warning: 2
  info: 2
  total: 4
status: issues_found
---

# Phase 5: Code Review Report

**Reviewed:** 2026-11-23T21:26:30Z
**Depth:** standard
**Files Reviewed:** 6
**Status:** issues_found

## Summary

Reviewed the Phase 5 (`05-casos-estudio`, `HU-EKOLabs-04: Casos de Estudio / Resultados Diseñados`) implementation across `src/index.html` (lines 229–296), `src/styles/main.css` (lines 1029–1160), `test/hu-ekolabs-04.spec.js`, and the 3 WebP assets in `src/assets/` (`project-saas.webp`, `project-ecommerce.webp`, `project-mobile.webp`) at `standard` depth.

- **Assets & HTML:** All 3 WebP assets exist in `src/assets/` with valid VP8 WebP headers and exact `800x500` (`16:10`) dimensions (`7.7K`–`12K`). `src/index.html` uses semantic `<section id="proyectos" aria-labelledby="proyectos-title">`, proper `h2` → `h3` heading hierarchy, static `<article class="project-card">` elements without interactive role traps, `loading="lazy"`, `decoding="async"`, explicit `width="800" height="500"`, and descriptive `alt` attributes.
- **CSS & Layout:** `.projects-grid` implements `1fr` on `< 1024px` (`gap: 24px`) and `repeat(3, 1fr)` on `>= 1024px` with `align-items: stretch`, `aspect-ratio: 16 / 10`, `overflow: hidden`, `scale(1.03)` on `:hover`, and `prefers-reduced-motion: reduce` support. Two warnings were identified regarding defensive CSS Grid track sizing (`minmax(0, 1fr)`) and a fixed `waitForTimeout(350)` in the Playwright hover test.
- **Tests:** `test/hu-ekolabs-04.spec.js` covers all 4 Gherkin scenarios across `375x812`, `768x1024`, `1024x768`, and `1440x900` (note: executing `npx playwright test` in this review session was blocked by sandbox `env: node: Operation not permitted`, so test quality was audited by static inspection).

*Note: `~/.gemini/antigravity/gsd-core/references/necessity-review.md` was unreadable due to system permission boundaries, so `necessity:` assessment is omitted from this report.*

## Narrative Findings (AI reviewer)

## Warnings

### WR-01: `.projects-grid` uses `1fr` / `repeat(3, 1fr)` instead of `minmax(0, 1fr)`

**File:** `src/styles/main.css:1067`, `src/styles/main.css:1074`
**Issue:** `.projects-grid` sets `grid-template-columns: 1fr` (line 1067) and `grid-template-columns: repeat(3, 1fr)` at `@media (min-width: 1024px)` (line 1074). In CSS Grid, `1fr` is equivalent to `minmax(auto, 1fr)`. Although `.project-card` currently has `overflow: hidden`, `.project-card__body` lacks `min-width: 0`, and if `overflow: hidden` on `.project-card` is ever changed, a long unbroken string (e.g., a URL or technical token in future copy) can expand the grid track beyond `1fr`, breaking the equal-width 3-column layout and causing horizontal overflow on mobile.
**Fix:**
```css
.projects-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-6);
  align-items: stretch;
}

@media (min-width: 1024px) {
  .projects-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
```

### WR-02: Escenario 4 hover assertion relies on fixed `waitForTimeout(350)`

**File:** `test/hu-ekolabs-04.spec.js:224-227`
**Issue:** After `await card.hover()`, the test waits a hardcoded `350ms` (`await page.waitForTimeout(350)`) and immediately asserts `expect(transform).toContain('matrix(1.03, 0, 0, 1.03')`. Under CI CPU load or slower rendering, a `300ms` CSS transition may still be mid-interpolation at `350ms`, causing intermittent flaky failures.
**Fix:** Replace the fixed sleep with `expect.poll()` so Playwright retries until the transition settles:
```js
await card.hover();
await expect
  .poll(async () => img.evaluate((el) => getComputedStyle(el).transform))
  .toContain('matrix(1.03, 0, 0, 1.03');
```

## Info

### IN-01: Unused `transitionProperty` query in `test/hu-ekolabs-04.spec.js`

**File:** `test/hu-ekolabs-04.spec.js:212-220`
**Issue:** Escenario 4 queries `transitionProperty: getComputedStyle(el).transitionProperty` inside `img.evaluate(...)` (line 214), but only asserts `overflowStyles[2].transitionDuration` (line 220) and never checks `transitionProperty`.
**Fix:** Either assert `expect(overflowStyles[2].transitionProperty).toBe('transform');` or remove the unused `transitionProperty` field from the evaluation object.

### IN-02: Minor font-size discrepancy for `.project-card__category` in `05-UI-SPEC.md`

**File:** `src/styles/main.css:1139`
**Issue:** `.planning/05-UI-SPEC.md` line 79 lists `var(--text-sm)` (`0.875rem`) for `.project-card__category`, whereas `.planning/05-UI-SPEC.md` line 115 and `src/styles/main.css:1139` use `font-size: 0.75rem;` (`12px`).
**Fix:** Update `.planning/05-UI-SPEC.md` line 79 to `0.75rem` if strict spec-to-code parity is desired; no CSS change is needed.

---

_Reviewed: 2026-11-23T21:26:30Z_
_Reviewer: the agent (gsd-code-reviewer)_
_Depth: standard_
