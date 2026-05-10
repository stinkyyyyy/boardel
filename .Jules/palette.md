## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2023-10-25 - Focus Visible and Tooltip Accessibility
**Learning:** Providing explicit `:focus-visible` styles with `box-shadow` and `color-mix` ensures robust focus indicators without breaking layouts. Triggering tooltips with `:focus-within` or adjacent sibling combinator instead of `:has()` ensures compatibility.
**Action:** Consistently apply `box-shadow` instead of `outline` for squircle/glass components and use sibling/focus-within selectors for accessible tooltips.
