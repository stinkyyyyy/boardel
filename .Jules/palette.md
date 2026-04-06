## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-04-06 - Keyboard Focus states on Glassmorphism UI

**Learning:** Utilizing standard `outline` for keyboard focus styles (e.g., `:focus-visible`) on custom squircle `.icon-btn` or `.glass-btn` UI elements causes clipping and layout issues, resulting in poor accessibility states.
**Action:** Always prefer using `box-shadow` combined with the semantic `--accent` CSS variable to provide prominent, rounded focus rings for keyboard users without causing structural layout shifts in glassmorphism component design.
