## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Keyboard Accessibility for Custom Tooltips

**Learning:** Custom tooltips that rely solely on `:hover` for visibility exclude keyboard users.
**Action:** Always include `:focus-within` on the container or `:focus-visible` on the trigger element to ensure tooltips are accessible via keyboard navigation.
