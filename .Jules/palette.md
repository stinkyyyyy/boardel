## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-04-26 - Keyboard Accessible Tooltips and Focus Rings
**Learning:** Tooltips that rely solely on `:hover` are inaccessible to keyboard users. Using `.tooltip-container:focus-within .tooltip` or `.tooltip-container button:focus-visible + .tooltip` ensures they appear during keyboard navigation. Additionally, using `box-shadow` combined with `color-mix(in srgb, var(--accent) 50%, transparent)` provides clear focus rings without causing layout shifts on squircle or glassmorphism elements.
**Action:** Always pair `:hover` with `:focus-within` or `:focus-visible` for tooltips. Use `box-shadow` with `color-mix` instead of `outline` for themable, non-disruptive focus indicators.
