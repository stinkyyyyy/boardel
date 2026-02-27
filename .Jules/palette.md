## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-11 - Focus Visibility for Tooltips

**Learning:** Adding `.tooltip-container:focus-within .tooltip` allows tooltips to appear when users navigate via keyboard, making icon-only buttons accessible without a mouse.
**Action:** Ensure all tooltip implementations include `:focus-within` selectors to support keyboard users.
