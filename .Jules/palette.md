## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Themed Focus Rings for Glassmorphic UIs

**Learning:** For interactive elements like `.icon-btn` and `.glass-btn` on transparent or glassmorphic backgrounds, standard `outline` or hardcoded `rgba` `box-shadow` values either break the design or fail to adapt to themes. Using `box-shadow` combined with `color-mix(in srgb, var(--accent) <percentage>%, transparent)` creates clear keyboard focus rings without causing layout shifts, maintaining theme adaptability while ensuring accessibility.
**Action:** Always use `color-mix(in srgb, var(--accent) <percentage>%, transparent)` for `:focus-visible` styles on custom interactive elements to ensure clear, adaptable keyboard focus indicators.
