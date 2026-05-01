## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Focus indicators on squircle/glassmorphism components
**Learning:** Standard CSS `outline` causes layout shifts and visual inconsistencies on elements with `border-radius` (squircles) or glassmorphism effects. Using `box-shadow` with `color-mix(in srgb, var(--accent) 50%, transparent)` creates a clear, theme-adaptable focus ring that resizes smoothly with the element's curved edges.
**Action:** Use `box-shadow` and `color-mix` for `:focus-visible` states on interactive `.icon-btn` and `.glass-btn` elements instead of `outline` or hardcoded rgba values.
