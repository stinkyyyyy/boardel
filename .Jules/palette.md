## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-13 - Focus Styles on Glassmorphism and Squircles
**Learning:** Interactive elements using glassmorphism or squircle designs (like `.icon-btn` and `.glass-btn`) shouldn't use default browser outlines as they often clip or look disjointed. Using `box-shadow` with `color-mix` provides a smooth, adaptable focus ring that conforms to the shape and matches the theme without causing layout shifts.
**Action:** Use `box-shadow` with `color-mix(in srgb, var(--accent) <percentage>%, transparent)` for `:focus-visible` on custom-shaped or translucent UI components to maintain visual integrity while providing clear accessibility indicators.
