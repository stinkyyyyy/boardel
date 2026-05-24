## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Focus States on Glassmorphism
**Learning:** Using `outline` on squircle/glassmorphic elements often looks broken or causes layout shifts. Using `box-shadow` with `color-mix(in srgb, var(--accent) 30%, transparent)` creates a beautiful, theme-adaptable focus ring that resizes perfectly to the element's existing border-radius.
**Action:** Use `box-shadow` + `color-mix` for focus rings on UI elements with custom borders or backdrops instead of standard `outline`.
