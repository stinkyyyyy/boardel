## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-13 - Focus Rings on Squircle/Glassmorphism UI
**Learning:** Standard `outline` can look clunky on squircle or glassmorphism components and might cause layout shifts. Using `box-shadow` combined with `color-mix(in srgb, var(--accent) 50%, transparent)` creates a visually pleasing, smooth focus ring that respects existing shapes and theme accents without shifting the layout.
**Action:** Use `box-shadow` with `color-mix` for `:focus-visible` states on custom buttons (like `.icon-btn` and `.glass-btn`) to maintain clean aesthetics while ensuring high accessibility.
