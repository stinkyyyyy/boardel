## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-03-28 - Focus styles for Squircle and Glassmorphism elements
**Learning:** Using `outline` for `:focus-visible` states on squircle and glassmorphism elements often creates visual issues and layout shifts due to their non-standard shapes.
**Action:** Always prefer `box-shadow` with the `--accent` variable over `outline` for custom interactive elements to provide clear keyboard focus rings while preserving native mouse click interactions and preventing layout shifts.
