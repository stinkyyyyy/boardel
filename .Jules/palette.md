## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-15 - Focus Styles on Glassmorphism
**Learning:** Using `box-shadow` instead of `outline` for `:focus-visible` on squircle and glassmorphism buttons provides a clear keyboard focus ring without causing layout shifts, while preserving native mouse click interactions.
**Action:** Implement `:focus-visible` using `box-shadow` and the `--accent` variable for interactive elements like `.icon-btn` and `.glass-btn`.
