## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Keyboard Accessibility for Tooltips and Squircles
**Learning:** Default browser `outline` often conflicts with the visual boundaries of squircle and glassmorphism elements, leading to poor visual keyboard focus states. Furthermore, CSS-based tooltips often only trigger on `:hover`, leaving keyboard users without context for icon-only buttons.
**Action:** Use `box-shadow` combined with `color-mix` for non-destructive focus rings on custom shapes. Explicitly append `:focus-within` and `:focus-visible` triggers to tooltip containers to ensure they appear during keyboard navigation.
