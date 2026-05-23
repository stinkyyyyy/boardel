## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2024-05-24 - Focus Visible for Glassmorphism
**Learning:** Using standard `outline` for `:focus-visible` styles on squircle/glassmorphism elements (like `.icon-btn` and `.glass-btn`) can cause awkward layouts or boxy artifacts that don't conform to the element's rounded border radius. Additionally, hardcoded RGBA values for focus rings break when theme colors update.
**Action:** Always use `box-shadow` combined with `color-mix(in srgb, var(--accent) 40%, transparent)` and `outline: none` to provide clear keyboard focus rings without layout shifts. This maintains the element's shape and perfectly adapts to theme color variables.
