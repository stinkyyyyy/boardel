## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-11 - Tooltips Need Keyboard Focus States

**Learning:** Relying purely on hover states (`:hover`) for tooltips causes them to be invisible to keyboard-only users who navigate the app using `Tab`.
**Action:** When creating or updating tooltips, always add focus states like `:focus-visible` and `:focus-within` to ensure keyboard accessibility.
