## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2023-10-27 - Glassmorphism Keyboard Focus Rings
**Learning:** Standard `outline` styles for focus rings can cause layout shifts or visual inconsistencies on squircle and glassmorphism elements, especially those with backdrop filters and translucent backgrounds.
**Action:** Use `box-shadow` combined with `color-mix(in srgb, var(--accent) 50%, transparent)` to create adaptable, consistent `:focus-visible` styles for interactive elements like `.icon-btn` and `.glass-btn` without breaking their aesthetic or triggering layout changes.
