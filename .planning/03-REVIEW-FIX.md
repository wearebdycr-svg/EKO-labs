---
phase: 03-bento-grid-pilares
fixed_at: 2026-11-23T20:06:00Z
review_path: .planning/03-REVIEW.md
iteration: 1
findings_in_scope: 5
fixed: 5
skipped: 0
status: all_fixed
---

# Phase 3: Code Review Fix Report

**Fixed at:** 2026-11-23T20:06:00Z
**Source review:** `.planning/03-REVIEW.md`
**Iteration:** 1
**Verification environment:** Main checkout (repository HEAD is an empty initial commit with untracked source files and `workflow.auto_commit: false`)

**Summary:**
- Findings in scope: 5 (`WR-01` through `WR-05`)
- Fixed: 5
- Skipped: 0

## Fixed Issues

### WR-01: Mismatched `width`/`height` HTML attributes on WebP mockups cause layout shifts (CLS)

**Files modified:** `src/index.html`
**Applied fix:** Updated the intrinsic `width` and `height` HTML attributes on all three Bento Grid WebP `<img>` elements to match their actual dimensions:
- `./assets/mockup-web.webp`: `width="640" height="358"`
- `./assets/mockup-mobile.webp`: `width="420" height="563"`
- `./assets/mockup-ux-layers.webp`: `width="480" height="480"`

### WR-02: Card 03 (`Consultoría UX/UI e Innovación`) splits into two cramped columns on Tablet (`768px`–`1199px`)

**Files modified:** `src/index.html`
**Applied fix:** Changed Card 03's body container class from `bento-card__body--split` to `bento-card__body--split-compact`, matching Card 02 so that Card 03 stacks copy and visual vertically on Tablet (`768px`–`1199px`) and splits side-by-side at Desktop (`>= 1200px`).

### WR-03: `initBentoGridCtas()` does not move keyboard focus to `#contact-type` after scrolling to `#contacto`

**Files modified:** `src/scripts/main.js`
**Applied fix:** Added `projectSelect.focus({ preventScroll: true });` immediately after `contactSection.scrollIntoView(...)` inside `initBentoGridCtas()`.

### WR-04: Desktop Bento Grid tracks (`9fr 3fr 3fr 5fr`) lack `minmax(0, ...)` floor

**Files modified:** `src/styles/main.css`
**Applied fix:** Updated `@media (min-width: 1200px)` `.bento-grid` `grid-template-columns` to `minmax(0, 9fr) minmax(0, 3fr) minmax(0, 3fr) minmax(0, 5fr)`.

### WR-05: Tablet (`768px`) layout, `:hover` border state, and WebP decoding are untested in `hu-ekolabs-02.spec.js`

**Files modified:** `test/hu-ekolabs-02.spec.js`
**Applied fix:**
- Added `Escenario 1b` verifying the Tablet (`768px–1199px`) 2-column Bento Grid layout (`"card1 card1" / "card2 card3" / "card4 card5"`) and vertical stacking inside Card 03.
- Added `img.complete && img.naturalWidth > 0` polling in `Escenario 3` after `scrollIntoViewIfNeeded()` for all 3 WebP mockups.
- Added `await card.hover()` and `rgba(34, 211, 238, 0.5)` border-color assertion in `Escenario 4` before testing `cta.focus()`.

## Verification

- `node -c src/scripts/main.js && node -c test/hu-ekolabs-02.spec.js`: passed (exit code 0).
- `npx playwright test` (across `mobile-360`, `tablet-768`, `desktop-1440`): **22 passed, 8 skipped** (viewport-gated `test.skip` scenarios), **0 failed** in `8.6s`.

---

_Fixed: 2026-11-23T20:06:00Z_
_Fixer: the agent (gsd-code-fixer)_
_Iteration: 1_
