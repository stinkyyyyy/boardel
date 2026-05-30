## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-05-30 - Focus Rings for Glassmorphism
**Learning:** Using `outline` for focus states on squircle or glassmorphism UI elements can cause unwanted layout shifts or visually clash with the border-radius.
**Action:** Use `box-shadow` combined with `color-mix(in srgb, var(--accent) <percentage>%, transparent)` to create seamless, adaptable focus rings that respect element curvature and maintain theme compatibility.
