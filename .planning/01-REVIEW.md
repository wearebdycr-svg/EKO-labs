---
phase: 01-estructura-base-hero
reviewed: 2026-11-23T19:22:05Z
depth: standard
files_reviewed: 4
files_reviewed_list:
  - src/index.html
  - src/styles/main.css
  - src/assets/hero-3d.svg
  - src/scripts/main.js
findings:
  critical: 0
  warning: 6
  info: 4
  total: 10
status: issues_found
---

# Phase 1: Code Review Report

**Reviewed:** 2026-11-23T19:22:05Z
**Depth:** standard
**Files Reviewed:** 4
**Status:** issues_found

## Summary

Reviewed the Phase 1 implementation (`src/index.html`, `src/styles/main.css`, `src/assets/hero-3d.svg`, and `src/scripts/main.js`) against `.planning/REQUIREMENTS.md` and `.planning/01-UI-SPEC.md`.

Overall, the implementation closely adheres to the design tokens, copywriting contract, responsive grid layout, and zero-dependency constraint. No critical security vulnerabilities (XSS, unsafe DOM manipulation, or external resource risks) were found: `main.js` uses safe DOM APIs (`textContent`, `classList`, `setAttribute`) and `hero-3d.svg` is static, self-contained XML without scripts or external references. However, there are 6 warnings around mobile drawer scrolling, native dark-mode form controls, sticky header `overflow-x` interaction, form validation accessibility, hero fallback layout shift, and initialization/resize edge cases, plus 4 minor informational items.

*Note: `~/.gemini/antigravity/gsd-core/references/necessity-review.md` was unreadable due to system permission boundaries, so `necessity:` assessment is omitted from this report.*

## Narrative Findings (AI reviewer)

## Warnings

### WR-01: Mobile navigation drawer lacks max-height and vertical scrolling for short viewports

**File:** `src/styles/main.css:209-227`
**Issue:** `.nav-menu` is positioned with `position: fixed; top: var(--navbar-height-mobile); left: 0; right: 0;` without `max-height` or `overflow-y: auto`. On short or landscape mobile viewports (e.g., `640x360`), the lower navigation links and the `"Iniciar proyecto ↗"` CTA can extend past the bottom of the viewport and become unreachable because fixed elements do not scroll with the document.
**Fix:**
```css
.nav-menu {
  /* ...existing styles... */
  max-height: calc(100dvh - var(--navbar-height-mobile));
  overflow-y: auto;
}
```

### WR-02: Missing `color-scheme: dark` can cause unreadable native `<select>` dropdowns

**File:** `src/styles/main.css:1-70`, `src/index.html:238-243`
**Issue:** `.form-control` applies light text (`#F8FAFC`) on a dark background (`#06060D`), but `:root` does not declare `color-scheme: dark`. On platforms where native `<select>` option popups default to the light system theme, `#F8FAFC` text can inherit into a light popup background, making `<option>` labels illegible.
**Fix:**
```css
:root {
  color-scheme: dark;
  /* ...existing tokens... */
}
```

### WR-03: `overflow-x: hidden` on both `html` and `body` risks breaking `position: sticky`

**File:** `src/styles/main.css:49-70`, `src/styles/main.css:146-155`
**Issue:** Applying `overflow-x: hidden` to both `html` and `body` causes `body` to establish a scroll container (since `overflow-y` computes to `auto` when `overflow-x` is `hidden`), which can prevent `.site-header` (`position: sticky; top: 0;`) from sticking to the viewport across browsers.
**Fix:**
```css
html,
body {
  overflow-x: clip;
}
```
*(If older browser fallback is required, apply `overflow-x: hidden` only on `main` or `html` rather than `body`.)*

### WR-04: Contact form validation lacks focus management, error association, and live clearing

**File:** `src/scripts/main.js:93-117`, `src/index.html:212-234`
**Issue:** When validation fails, `aria-invalid="true"` is set on invalid inputs, but:
1. Focus is not moved to the first invalid field, leaving keyboard and screen reader users on the submit button.
2. `#form-status` is not associated with the invalid inputs via `aria-describedby`.
3. `aria-invalid="true"` and its red error border persist while the user types corrections until the form is submitted again.
**Fix:**
```javascript
if (!isNameValid || !isEmailValid) {
  statusEl.className = "form-status form-status--error";
  statusEl.textContent =
    "Por favor completa los campos requeridos (nombre y correo válido) para continuar.";
  (!isNameValid ? nameInput : emailInput).focus();
  return;
}
```
Also attach `input` event listeners on `nameInput` and `emailInput` to clear `aria-invalid` once the field is edited, and reference `form-status` with `aria-describedby="form-status"` when invalid.

### WR-05: Hero 3D fallback causes vertical layout shift when image height differs from `320px`

**File:** `src/styles/main.css:367-398`, `src/index.html:72-78`
**Issue:** `#hero-3d-img` has `width="520" height="420"` and `height: auto; max-height: 420px;`. While loading or hanging before the `3000ms` timeout, `.hero-visual` reserves up to `420px` of height. When `.hero-visual--fallback` sets `#hero-3d-img { display: none; }`, `.hero-visual` collapses to `min-height: 320px`, shifting content below on mobile and shifting `.hero__content` vertically on desktop (where `.hero__grid` centers items against the tallest column).
**Fix:**
```css
.hero-visual {
  /* ...existing styles... */
  aspect-ratio: 520 / 420;
  max-height: 420px;
}

.hero-visual--fallback #hero-3d-img {
  visibility: hidden;
  pointer-events: none;
}
```

### WR-06: Stale mobile menu state on viewport resize and unnecessary fallback timer when image is cached

**File:** `src/scripts/main.js:4-41`, `src/scripts/main.js:59-81`
**Issue:**
1. In `initMobileMenu()`, if the mobile menu is opened (`is-open`, `aria-expanded="true"`) and the user resizes to desktop (`>= 1024px`) and back to `< 1024px`, the menu remains unexpectedly open.
2. In `initHeroVisualResilience()`, if `heroImg.complete && heroImg.naturalWidth > 0` at initialization (e.g., cached SVG), the `3000ms` `setTimeout` is still scheduled unnecessarily.
**Fix:**
1. Listen to `window.matchMedia("(min-width: 1024px)")` `change` events to call `setMenuState(false)` when entering desktop width.
2. Return early in `initHeroVisualResilience()` when `heroImg.complete && heroImg.naturalWidth > 0`.

## Info

### IN-01: Required form fields lack a visual indicator

**File:** `src/index.html:210-234`
**Issue:** `Nombre` and `Correo electrónico` are required (`required` attribute and validated in JS), but their `<label>` text does not visually indicate they are required.
**Fix:** Add a subtle required indicator (e.g., `<span aria-hidden="true">*</span>` or `(requerido)`) to the labels for `#contact-name` and `#contact-email`.

### IN-02: Hardcoded background hex in `.hero-visual--fallback`

**File:** `src/styles/main.css:392`
**Issue:** The radial gradient stop uses literal `#06060D` instead of `var(--bg-visual)`.
**Fix:** Replace `#06060D` with `var(--bg-visual)`.

### IN-03: Button hover transform is not disabled under `prefers-reduced-motion`

**File:** `src/styles/main.css:54-58`, `src/styles/main.css:120-127`
**Issue:** `@media (prefers-reduced-motion: reduce)` resets `scroll-behavior: auto`, but `.btn` retains its `transition` and `translateY(-1px)` hover movement.
**Fix:** Add `.btn { transition: none; transform: none; }` inside `@media (prefers-reduced-motion: reduce)`.

### IN-04: `<section>` landmarks lack `aria-labelledby`

**File:** `src/index.html:59-265`
**Issue:** Content `<section>` elements do not reference their headings via `aria-labelledby`, so screen reader landmark lists only announce generic "section" regions.
**Fix:** Add `id` attributes to section `<h1>`/`<h2>` elements and matching `aria-labelledby` attributes on each `<section>`.

---

_Reviewed: 2026-11-23T19:22:05Z_
_Reviewer: the agent (gsd-code-reviewer)_
_Depth: standard_
