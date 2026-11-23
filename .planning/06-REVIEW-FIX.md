---
phase: 06-formulario-contacto
fixed_at: 2026-11-23T21:59:00Z
review_path: .planning/06-REVIEW.md
iteration: 1
findings_in_scope: 6
fixed: 6
skipped: 0
status: all_fixed
---

# Phase 6: Code Review Fix Report

**Fixed at:** 2026-11-23T21:59:00Z
**Source review:** `.planning/06-REVIEW.md`
**Iteration:** 1
**Verification environment:** Main checkout (`workflow.auto_commit: false`, source files untracked in git)

**Summary:**
- Findings in scope: 6 (`WR-01`, `WR-02`, `WR-03`, `IN-01`, `IN-02`, `IN-03`)
- Fixed: 6
- Skipped: 0

## Fixed Issues

### WR-01: Unvalidated `data-endpoint` attribute passed directly to `fetch()`

**Files modified:** `src/scripts/main.js`
**Applied fix:** Added `resolveSafeEndpoint(rawEndpoint)` (lines 216–234) and used it on `form.getAttribute("data-endpoint")` before `fetch()` (line 257). Only root-relative paths starting with a single `/` or same-origin `http(s)://` URLs are allowed; any cross-origin, protocol-relative (`//`), non-HTTP, or malformed value falls back to `"/api/contact"`.

### WR-02: Missing `AbortController` timeout on `fetch()` can permanently lock the submit button

**Files modified:** `src/scripts/main.js`
**Applied fix:** Added a 15000ms `AbortController` timeout around `fetch(endpoint, ...)` passing `signal: controller ? controller.signal : undefined`, and cleared `timeoutId` in `.finally()` before resetting `isSubmitting`, `submitBtn.disabled`, and `submitBtn.textContent` (lines 271–312).

### WR-03: Missing `maxlength` bounds on `#contact-name`, `#contact-email`, and `#contact-company`

**Files modified:** `src/index.html`
**Applied fix:** Added `maxlength="120"` on `#contact-name` (line 475), `maxlength="254"` on `#contact-email` (line 490), and `maxlength="120"` on `#contact-company` (line 533).

### IN-01: `textarea.form-control` allows horizontal resizing

**Files modified:** `src/styles/main.css`
**Applied fix:** Added `textarea.form-control { resize: vertical; }` (lines 882–884) to prevent horizontal resizing outside `.contact-card`.

### IN-02: `.form-row--2col` uses `1fr` / `repeat(2, 1fr)` instead of `minmax(0, 1fr)`

**Files modified:** `src/styles/main.css`
**Applied fix:** Updated `.form-row--2col` base `grid-template-columns` to `minmax(0, 1fr)` (line 843) and `@media (min-width: 768px)` `grid-template-columns` to `repeat(2, minmax(0, 1fr))` (line 969).

### IN-03: Inline error-clearing on `input`/`change` is not asserted in `test/hu-ekolabs-05.spec.js`

**Files modified:** `test/hu-ekolabs-05.spec.js`
**Applied fix:** Added assertions in Escenario 4 verifying that filling valid values into `#contact-name` and `#contact-email` and selecting an option in `#contact-type` removes `aria-invalid="true"` and clears `#error-contact-name`, `#error-contact-email`, and `#error-contact-type` (lines 201–210).

## Verification

- **Tier 1 (re-read modified sections):** Passed for `src/scripts/main.js` (lines 214–320), `src/index.html` (lines 465–540), `src/styles/main.css` (lines 838–890, 960–980), and `test/hu-ekolabs-05.spec.js` (lines 190–215).
- **Tier 2 (`node -c src/scripts/main.js && node -c test/hu-ekolabs-05.spec.js`):** Passed with exit code 0.
- **Playwright full suite (`npx playwright test`):** Passed — 51 passed, 27 skipped (viewport-gated), 0 failed (12.4s).

---

_Fixed: 2026-11-23T21:59:00Z_
_Fixer: the agent (gsd-code-fixer)_
_Iteration: 1_
