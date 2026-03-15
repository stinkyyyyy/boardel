## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-03-15 - CSS-only Tooltip Keyboard Accessibility

**Learning:** Tooltips built purely with CSS `:hover` selectors often fail keyboard accessibility since they don't trigger when navigating with the Tab key.
**Action:** Always include `:focus-within` on the container or `:focus-visible` on the triggering element alongside `:hover` to ensure tooltips appear for keyboard users.
