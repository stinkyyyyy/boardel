## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Focus Styles on Glassmorphism

**Learning:** Using `outline` for focus indicators on squircle or glassmorphism elements often causes subtle layout shifts or ugly sharp corners. Using `box-shadow` combined with `color-mix(in srgb, var(--accent) 40%, transparent)` achieves a clear, accessible focus ring that respects element border-radius and theme colors without layout disruption.
**Action:** Always prefer `box-shadow` with `color-mix` over `outline` for custom-shaped or visually complex interactive elements.
