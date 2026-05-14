## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2024-05-15 - Focus Visible Styles for Glassmorphism
**Learning:** Using `outline` for `:focus-visible` states on squircle or glassmorphism elements can cause unwanted layout shifts or ugly borders.
**Action:** Use `box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 50%, transparent)` to provide a clear focus ring without causing layout shifts, maintaining theme adaptability while ensuring keyboard accessibility.
