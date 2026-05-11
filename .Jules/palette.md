## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2023-10-25 - Non-intrusive focus rings and tooltips

**Learning:** Using `box-shadow` with `color-mix` provides highly adaptable focus rings that don't disrupt layout, especially useful for squircle or glassmorphism buttons. For tooltips, chaining `.tooltip-container:focus-within .tooltip` alongside hover rules enables keyboard accessibility without structural DOM changes.
**Action:** Use `box-shadow` and `color-mix(in srgb, var(--accent) <percentage>%, transparent)` for `:focus-visible` styles on interactive elements. Link tooltips to focus via adjacent sibling (`+`) or container `:focus-within`.
