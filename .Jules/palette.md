## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-23 - Tooltip Visibility with `:focus-within`
**Learning:** Simply adding `:focus-within` to tooltip containers provides immediate keyboard accessibility without needing JavaScript event listeners for focus/blur.
**Action:** Use `:focus-within` pattern for all future CSS-only tooltips.
