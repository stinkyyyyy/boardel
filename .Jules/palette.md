## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2026-05-22 - Focus Indicators for Glassmorphism
**Learning:** Using `outline` for focus states on squircle or glassmorphism components can cause layout issues or look visually jarring. Combining `box-shadow` with `color-mix(in srgb, var(--accent) <percentage>%, transparent)` creates a cohesive, theme-adaptable focus ring without shifting layout.
**Action:** When adding `:focus-visible` styles to custom interactive elements, prefer `box-shadow` with `color-mix` over `outline` or hardcoded rgba values to ensure visual consistency and accessibility.
