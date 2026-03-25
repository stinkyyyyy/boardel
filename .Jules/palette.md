## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Keyboard Focus on Custom Shapes

**Learning:** Using `outline` for `:focus-visible` on elements with custom border radii (like squircles) or glassmorphism can break the visual design. Using `box-shadow` with the theme's accent color provides clear, accessible focus rings for keyboard users while preserving the aesthetics for mouse users.
**Action:** Always use `box-shadow: 0 0 0 3px var(--accent)` instead of `outline` for `:focus-visible` states on custom-styled interactive elements.
