## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-26 - Keyboard Accessible Tooltips
**Learning:** Tooltips that only appear on `:hover` completely exclude keyboard users from seeing helpful context.
**Action:** Always include `.tooltip-container:focus-within .tooltip` alongside hover selectors to ensure keyboard accessibility.
