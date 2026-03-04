## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2026-03-04 - Keyboard Navigation Tooltips
**Learning:** By default, tooltips implemented via CSS `:hover` are inaccessible to keyboard users navigating via Tab.
**Action:** Always include `:focus-within` on the tooltip container and `button:focus-visible + .tooltip` selectors when implementing CSS-only tooltips to ensure they are shown during keyboard navigation.
