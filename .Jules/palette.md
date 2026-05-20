## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2023-10-25 - Focus Visible and Tooltips Accessibility
**Learning:** Hardcoded rgba box-shadows or outlines for focus states can cause layout shifts on glassmorphism/squircle elements. Combining `box-shadow` with `color-mix(in srgb, var(--accent) <percentage>%, transparent)` creates a clean, theme-adaptable focus ring. Furthermore, adding `:focus-within` to tooltip containers ensures tooltips display cleanly when keyboard navigating.
**Action:** Always prefer `box-shadow` with `color-mix` over `outline` for focus states on custom interactive elements to preserve shape and avoid layout shifts. Ensure all custom tooltips support `:focus-within` and `:focus-visible` for proper keyboard accessibility.
