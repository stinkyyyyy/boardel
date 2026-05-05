## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2023-11-23 - Better keyboard focus with tooltips
**Learning:** Combining `color-mix` with `box-shadow` for `:focus-visible` creates clean focus rings on custom UI shapes (squircle/glass) without breaking layouts, and making tooltips visible on `:focus-within` helps keyboard users immediately understand icon-only buttons.
**Action:** Ensure all interactive elements have explicit `:focus-visible` styles using box-shadow and pair them with accessible tooltips that appear on keyboard focus.
