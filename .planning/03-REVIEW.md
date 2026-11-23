---
phase: 03-bento-grid-pilares
reviewed: 2026-11-23T20:05:00Z
depth: standard
files_reviewed: 5
files_reviewed_list:
  - src/index.html
  - src/styles/main.css
  - src/scripts/main.js
  - test/serve.js
  - test/hu-ekolabs-02.spec.js
findings:
  critical: 0
  warning: 5
  info: 3
  total: 8
status: issues_found
---

# Phase 3: Code Review Report

**Reviewed:** 2026-11-23T20:05:00Z
**Depth:** standard
**Files Reviewed:** 5
**Status:** issues_found

## Summary

Reviewed the Phase 3 (`HU-EKOLabs-02: Bento Grid de Pilares Comerciales`) implementation across `src/index.html`, `src/styles/main.css`, `src/scripts/main.js`, `test/serve.js`, and `test/hu-ekolabs-02.spec.js` against `.planning/03-CONTEXT.md`, `.planning/03-UI-SPEC.md`, and `.planning/03-PLAN.md`.

No critical security vulnerabilities were found: `src/scripts/main.js` uses safe DOM APIs (`getAttribute`, `scrollIntoView`, `dispatchEvent`) and validates `data-project` values against existing `<option>` elements before updating `#contact-type`, while `test/serve.js` binds to `127.0.0.1` with path-traversal guards and explicit `image/webp` MIME support. However, there are **5 warnings** (mismatched `width`/`height` HTML attributes on the three WebP mockups causing layout shifts, a cramped 2-column split inside Card 03 on tablet viewports, missing keyboard focus transfer in `initBentoGridCtas()`, missing `minmax(0, ...)` floor on desktop grid tracks, and test coverage gaps for tablet `768px`, `:hover`, and WebP `naturalWidth` decoding) plus **3 informational items**.

*Note: `~/.gemini/antigravity/gsd-core/references/necessity-review.md` was unreadable due to system permission boundaries, so `necessity:` assessment is omitted from this report.*

## Narrative Findings (AI reviewer)

## Warnings

### WR-01: Mismatched `width`/`height` HTML attributes on WebP mockups cause layout shifts (CLS)

**File:** `src/index.html:113-120`, `src/index.html:141-148`, `src/index.html:169-176`
**Issue:** The three `loading="lazy"` WebP images declare HTML `width`/`height` attributes whose aspect ratios do not match the actual intrinsic dimensions of the generated WebP files:
- `src/assets/mockup-web.webp` is `640x358`, but `src/index.html` declares `width="640" height="400"`.
- `src/assets/mockup-mobile.webp` is `420x563`, but `src/index.html` declares `width="360" height="420"`.
- `src/assets/mockup-ux-layers.webp` is `480x480`, but `src/index.html` declares `width="420" height="360"`.

Because `src/styles/main.css:694-699` applies `width: 100%; height: auto;`, the browser reserves space using the HTML attribute ratio before load and then reflows to the intrinsic ratio once decoded, causing ~10.5%–16.7% vertical layout shift per image (contrary to `03-CONTEXT.md`).
**Fix:** Update the `width` and `height` attributes to match each asset's intrinsic dimensions:
```html
<!-- Card 01 -->
<img src="./assets/mockup-web.webp" ... width="640" height="358" />

<!-- Card 02 -->
<img src="./assets/mockup-mobile.webp" ... width="420" height="563" />

<!-- Card 03 -->
<img src="./assets/mockup-ux-layers.webp" ... width="480" height="480" />
```

### WR-02: Card 03 (`Consultoría UX/UI e Innovación`) splits into two cramped columns on Tablet (`768px`–`1199px`)

**File:** `src/index.html:163`, `src/styles/main.css:609-621`
**Issue:** Card 03 uses `.bento-card__body--split`, which switches to `grid-template-columns: 1.05fr 0.95fr; gap: var(--space-6);` at `@media (min-width: 768px)`. In the Tablet grid (`768px`–`1199px`), `"card2 card3"` places Card 03 in a single 50%-width column (`~302px` inner width at `768px`), unlike Card 01 (`"card1 card1"`, full width). Splitting `~302px` with a `24px` gap compresses the text column to `~146px` and the visual to `~132px`, cramping the `1.375rem` heading and body text while Card 02 next to it remains stacked vertically until `1200px`.
**Fix:** Use `.bento-card__body--split-compact` on Card 03 (or scope `.bento-card--3 .bento-card__body--split` to `@media (min-width: 1200px)`), so it stacks cleanly on Tablet and splits side-by-side at Desktop (`>= 1200px`) where it occupies `45%` of the full grid.

### WR-03: `initBentoGridCtas()` does not move keyboard focus to `#contact-type` after scrolling to `#contacto`

**File:** `src/scripts/main.js:156-186`
**Issue:** Clicking a `.bento-card__cta` button updates `#contact-type` and calls `contactSection.scrollIntoView(...)`, but leaves focus stranded on the `"↗"` button inside `#servicios`. For keyboard and screen-reader users, scrolling the viewport without moving focus forces them to tab through the rest of the page to reach the preselected control (contrary to `03-UI-SPEC.md` Section 6 step 4).
**Fix:**
```javascript
contactSection.scrollIntoView({
  behavior: reduceMotionMq.matches ? "auto" : "smooth",
  block: "start",
});
projectSelect.focus({ preventScroll: true });
```

### WR-04: Desktop Bento Grid tracks (`9fr 3fr 3fr 5fr`) lack `minmax(0, ...)` floor

**File:** `src/styles/main.css:513-520`
**Issue:** At `@media (min-width: 1200px)`, `.bento-grid` defines `grid-template-columns: 9fr 3fr 3fr 5fr;`. In CSS Grid, bare `<flex>` tracks (`9fr`) default to `minmax(auto, 9fr)`, allowing intrinsic minimum widths of child content to push track widths away from the exact `60% / 40%` and `45% / 30% / 25%` proportions. Tablet (`line 505`) already uses `minmax(0, 1fr)` for this reason, while Desktop does not.
**Fix:**
```css
@media (min-width: 1200px) {
  .bento-grid {
    grid-template-columns: minmax(0, 9fr) minmax(0, 3fr) minmax(0, 3fr) minmax(0, 5fr);
    grid-template-areas:
      "card1 card1 card2 card2"
      "card3 card4 card4 card5";
  }
}
```

### WR-05: Tablet (`768px`) layout, `:hover` border state, and WebP decoding are untested in `hu-ekolabs-02.spec.js`

**File:** `test/hu-ekolabs-02.spec.js:6-8`, `test/hu-ekolabs-02.spec.js:79-81`, `test/hu-ekolabs-02.spec.js:104-118`, `test/hu-ekolabs-02.spec.js:126-151`
**Issue:**
1. `Escenario 1` skips `viewport.width < 1200` and `Escenario 3` skips `viewport.width >= 768`, so the `tablet-768` 2-column `grid-template-areas` layout (`"card1 card1" / "card2 card3" / "card4 card5"`) is never asserted.
2. `Escenario 3` checks `loading="lazy"` and `.webp` `src`, but never verifies `img.complete && img.naturalWidth > 0` to confirm the WebP images actually decoded without 404/format errors.
3. `Escenario 4` tests `cta.focus()` only, without asserting pointer `.hover()` or keyboard `Tab` navigation.
**Fix:** Add a Tablet (`768 <= viewport.width < 1200`) layout test asserting 2-column `grid-template-areas` geometry, assert `naturalWidth > 0` on all 3 WebP images after scrolling into view, and add a `.hover()` border-color assertion in `Escenario 4`.

## Info

### IN-01: Bento card and CTA transitions are not disabled under `prefers-reduced-motion: reduce`

**File:** `src/styles/main.css:55-59`, `src/styles/main.css:533`, `src/styles/main.css:585`
**Issue:** `.bento-card` and `.bento-card__cta` define `0.2s ease` CSS transitions that are not reset inside `@media (prefers-reduced-motion: reduce)`.
**Fix:** Add `.bento-card, .bento-card__cta { transition: none; }` inside `@media (prefers-reduced-motion: reduce)`.

### IN-02: Minor UI-SPEC drift on `.bento-card` hover/focus shadow and `.bento-tag` styling

**File:** `src/styles/main.css:548-552`, `src/styles/main.css:673-683`
**Issue:** `.planning/03-UI-SPEC.md` specifies `box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(34, 211, 238, 0.15);` on `.bento-card:hover, .bento-card:focus-within` and `font-weight: 500; color: #E2E8F0;` on `.bento-tag`, whereas `src/styles/main.css` omits the `1px` outer ring shadow and uses `font-weight: var(--font-regular)` (`400`) and `#CBD5E1`.
**Fix:** Align `.bento-card:hover, .bento-card:focus-within` `box-shadow` and `.bento-tag` `font-weight`/`color` with `.planning/03-UI-SPEC.md`.

### IN-03: `test/serve.js` does not restrict HTTP methods to `GET` and `HEAD`

**File:** `test/serve.js:21-69`
**Issue:** The static test server serves file contents for any HTTP method (e.g., `POST`) and sends full bodies for `HEAD` requests.
**Fix:** Return `405 Method Not Allowed` for methods other than `GET` and `HEAD`, and skip sending the body when `req.method === 'HEAD'`.

---

_Reviewed: 2026-11-23T20:05:00Z_
_Reviewer: the agent (gsd-code-reviewer)_
_Depth: standard_
