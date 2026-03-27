## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-11 - Focus Visible Styles for Squircle/Glassmorphism Buttons

**Learning:** Using `box-shadow` and `outline: none` for `:focus-visible` on custom elements like `.icon-btn` (squircle) and `.glass-btn` provides clear keyboard focus rings without causing layout shifts, while still preserving native mouse click interactions.
**Action:** Always prefer `box-shadow` for focus indicators on interactive elements with complex shapes or glassmorphism effects to maintain visual consistency and accessibility.
