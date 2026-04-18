## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Accessible Focus Rings on Glassmorphism UI
**Learning:** Using `color-mix(in srgb, var(--accent) <percentage>%, transparent)` with `box-shadow` instead of `outline` or hardcoded rgba values provides clear keyboard focus rings without causing layout shifts on squircle or glassmorphism elements, while maintaining theme adaptability. Additionally, explicitly adding `:focus-visible` states to trigger tooltips (`.tooltip-container button:focus-visible + .tooltip`) is required for keyboard users, as hover states alone are insufficient.
**Action:** Always implement `:focus-visible` styles for interactive elements using the `box-shadow` + `color-mix` pattern for glass/squircle UIs, and ensure custom tooltips display on keyboard focus, not just pointer hover.
