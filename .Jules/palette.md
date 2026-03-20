## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-03-20 - Ensure Tooltips React to Keyboard Focus
**Learning:** Tooltips that only appear on mouse `:hover` exclude keyboard users and screen readers from seeing critical UI information. Interactive elements (especially icon-only buttons) must trigger their associated tooltips on `:focus-visible` or `:focus-within`.
**Action:** When creating or refactoring tooltip patterns (e.g., `.tooltip-container`), implement `:focus-within` on the container and `:focus-visible` on the trigger element to ensure universal access.
