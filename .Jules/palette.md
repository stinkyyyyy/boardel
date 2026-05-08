## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2024-05-08 - Accessible Focus States for Glassmorphism

**Learning:** Standard `outline` can cause visual layout shifts or look jarring on squircle borders and glassmorphism elements. Using `box-shadow` combined with `color-mix(in srgb, var(--accent) 50%, transparent)` creates a clean, theme-adaptive focus ring without disrupting the layout or requiring hardcoded RGBA values.
**Action:** Use the `box-shadow` + `color-mix` pattern for `:focus-visible` on interactive elements (`.icon-btn`, `.glass-btn`) to maintain keyboard accessibility on styled components.
