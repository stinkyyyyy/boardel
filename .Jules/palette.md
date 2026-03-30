## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-03-30 - Focus Rings on Squircle/Glassmorphism Elements

**Learning:** Using native `outline` for focus indicators on elements with `border-radius` or glassmorphism backgrounds can cause visual glitches or misaligned rectangles.
**Action:** Always use `box-shadow` coupled with the `--accent` variable for `:focus-visible` states on these complex UI components to maintain layout stability and visual polish while ensuring keyboard accessibility.
