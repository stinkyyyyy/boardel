## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-11 - Custom Focus Indicators with CSS variables
**Learning:** When using squircle shapes or glassmorphism, native `outline` creates visual artifacts or mismatched bounds. Using `box-shadow` combined with `color-mix` against the theme's `--accent` color provides a seamless, adaptable focus ring.
**Action:** For interactive elements with custom shapes or backgrounds, apply `:focus-visible { outline: none; box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 50%, transparent); }` to ensure keyboard accessibility without breaking the visual design.
