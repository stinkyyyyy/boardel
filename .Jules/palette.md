## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Box-shadow for Focus Rings
**Learning:** Using `outline` for keyboard focus states on styled squircle or glassmorphism interactive elements can cause undesired layout shifts or break the visual geometry.
**Action:** Always prefer using `box-shadow` combined with `outline: none` for `:focus-visible` styling on custom shaped or glass buttons to provide clear keyboard focus rings while maintaining visual integrity.
