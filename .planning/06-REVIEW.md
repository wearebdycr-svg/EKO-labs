---
phase: 06-formulario-contacto
reviewed: 2026-11-23T21:58:00Z
depth: standard
files_reviewed: 4
files_reviewed_list:
  - src/index.html
  - src/styles/main.css
  - src/scripts/main.js
  - test/hu-ekolabs-05.spec.js
findings:
  critical: 0
  warning: 3
  info: 3
  total: 6
status: issues_found
---

# Phase 6: Code Review Report

**Reviewed:** 2026-11-23T21:58:00Z
**Depth:** standard
**Files Reviewed:** 4
**Status:** issues_found

## Summary

Reviewed the Phase 6 (`06-formulario-contacto`, `HU-EKOLabs-05: Formulario de Captación y Briefing de Proyecto`) implementation across `src/index.html` (lines 451–560), `src/styles/main.css` (lines 778–975), `src/scripts/main.js` (lines 96–329), and `test/hu-ekolabs-05.spec.js` at `standard` depth against `.planning/06-CONTEXT.md` and `.planning/06-UI-SPEC.md`.

- **HTML & Accessibility:** `#contacto` uses semantic `<section aria-labelledby="contacto-title">`, proper `h2` → `h3` hierarchy, explicit `<label for="...">` associations, `novalidate` with `aria-invalid="true"` and `aria-describedby`, `role="alert"` on field errors, and `role="status"` / `aria-live="polite"` on `#contact-message-limit` and `#form-status`. No XSS sinks exist (all DOM updates in `main.js` use `.textContent`).
- **JavaScript & Security:** Client-side synchronous validation, focus on the first invalid field, 1000-char `maxlength` limit alert, and `isSubmitting` + `submitBtn.disabled` anti-double-submit protection are properly implemented. Three warnings were identified: unvalidated `data-endpoint` passed to `fetch()`, lack of a request timeout (`AbortController`) on `fetch()`, and missing `maxlength` limits on `name`, `email`, and `company` inputs.
- **CSS & Responsiveness:** Mobile (`< 768px`) stacks `.form-row--2col` to 1 column with `font-size: 1rem` (`16px`) on `.form-control`, desktop (`>= 1024px`) renders the 2-column `.contact-layout`, error borders use `#EF4444`, and color contrast meets WCAG AA/AAA tokens from `06-UI-SPEC.md`.
- **Tests:** `test/hu-ekolabs-05.spec.js` covers all 4 Gherkin scenarios, HTTP 500 error preservation, mobile `< 768px`, and desktop `>= 1024px` layouts (note: executing `npx playwright test test/hu-ekolabs-05.spec.js` in this review session was blocked by sandbox `env: node: Operation not permitted`, so test quality was audited by static inspection).

*Note: `~/.gemini/antigravity/gsd-core/references/necessity-review.md` was unreadable due to system permission boundaries, so `necessity:` assessment is omitted from this report.*

## Narrative Findings (AI reviewer)

## Warnings

### WR-01: Unvalidated `data-endpoint` attribute passed directly to `fetch()`

**File:** `src/scripts/main.js:237`, `src/scripts/main.js:251`
**Issue:** `var endpoint = form.getAttribute("data-endpoint") || "/api/contact";` is passed directly to `fetch(endpoint, ...)` without validating that it is a same-origin URL or safe relative path. If `data-endpoint` were misconfigured or altered in the DOM to an external origin or protocol-relative URL (`//evil.example/collect`), submitting the form would exfiltrate user PII (`name`, `email`, `company`, `message`, `budget`).
**Fix:** Validate that `endpoint` resolves to the same origin before calling `fetch()`:
```js
var rawEndpoint = form.getAttribute("data-endpoint") || "/api/contact";
var parsedEndpoint = new URL(rawEndpoint, window.location.origin);
if (parsedEndpoint.origin !== window.location.origin) {
  throw new Error("Invalid cross-origin contact endpoint");
}
var endpoint = parsedEndpoint.pathname + parsedEndpoint.search;
```

### WR-02: Missing `AbortController` timeout on `fetch()` can permanently lock the submit button

**File:** `src/scripts/main.js:247-280`
**Issue:** `isSubmitting = true` and `submitBtn.disabled = true` are only reset inside `.finally()`. Because `fetch(endpoint, ...)` has no timeout or `AbortController`, a stalled network connection or unresponsive backend will leave the button stuck on `"Enviando solicitud..."` and `disabled` indefinitely, preventing the user from retrying without reloading the page.
**Fix:** Add an `AbortController` timeout (e.g., 15 seconds) and clear the timer in `.finally()`:
```js
var controller = typeof AbortController === "function" ? new AbortController() : null;
var timeoutId = controller
  ? setTimeout(function () {
      controller.abort();
    }, 15000)
  : null;

fetch(endpoint, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(payload),
  signal: controller ? controller.signal : undefined,
})
  /* ... */
  .finally(function () {
    if (timeoutId !== null) clearTimeout(timeoutId);
    isSubmitting = false;
    submitBtn.disabled = false;
    submitBtn.textContent = DEFAULT_SUBMIT_TEXT;
  });
```

### WR-03: Missing `maxlength` bounds on `#contact-name`, `#contact-email`, and `#contact-company`

**File:** `src/index.html:469-477`, `src/index.html:483-491`, `src/index.html:526-533`
**Issue:** While `#contact-message` enforces `maxlength="1000"`, `#contact-name`, `#contact-email`, and `#contact-company` have no `maxlength` attribute or JS length check. Unbounded text inputs allow arbitrarily large strings to be serialized into the JSON `POST` payload.
**Fix:** Add explicit `maxlength` attributes to those inputs in `src/index.html`:
```html
<input id="contact-name" name="name" type="text" class="form-control" required maxlength="120" autocomplete="name" placeholder="Tu nombre" />
<input id="contact-email" name="email" type="email" class="form-control" required maxlength="254" autocomplete="email" placeholder="nombre@empresa.com" />
<input id="contact-company" name="company" type="text" class="form-control" maxlength="120" autocomplete="organization" placeholder="Nombre de tu organización" />
```

## Info

### IN-01: `textarea.form-control` allows horizontal resizing

**File:** `src/styles/main.css:861-872`
**Issue:** `<textarea id="contact-message" class="form-control">` inherits browser-default `resize: both`, allowing users to drag the textarea wider than `.contact-card` on desktop or mobile.
**Fix:** Restrict resizing to vertical only:
```css
textarea.form-control {
  resize: vertical;
}
```

### IN-02: `.form-row--2col` uses `1fr` / `repeat(2, 1fr)` instead of `minmax(0, 1fr)`

**File:** `src/styles/main.css:843`, `src/styles/main.css:965`
**Issue:** `.form-row--2col` uses `grid-template-columns: 1fr` (line 843) and `repeat(2, 1fr)` (line 965). Although `.form-field` sets `min-width: 0` (line 851), using `minmax(0, 1fr)` and `repeat(2, minmax(0, 1fr))` matches `.contact-layout` (line 971) and `05-REVIEW.md` WR-01 for consistent grid track blowout protection.
**Fix:** Update `.form-row--2col` to `minmax(0, 1fr)` on mobile and `repeat(2, minmax(0, 1fr))` at `@media (min-width: 768px)`.

### IN-03: Inline error-clearing on `input`/`change` is not asserted in `test/hu-ekolabs-05.spec.js`

**File:** `test/hu-ekolabs-05.spec.js:168-200`
**Issue:** `06-UI-SPEC.md` (line 135) specifies that correcting an invalid field clears its individual error state (`src/scripts/main.js:204-214`), but Escenario 4 in `test/hu-ekolabs-05.spec.js` does not assert that fixing `#contact-name` or `#contact-email` removes `aria-invalid` and clears the error message.
**Fix:** Add an assertion in Escenario 4 verifying that filling a valid name and email clears `aria-invalid` and hides `#error-contact-name` and `#error-contact-email`.

---

_Reviewed: 2026-11-23T21:58:00Z_
_Reviewer: the agent (gsd-code-reviewer)_
_Depth: standard_
