## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-13 - Non-Layout-Shifting Focus Rings for Glassmorphism
**Learning:** Using `outline` on squircle or glassmorphic elements can break the visual shape or cause minor layout issues.
**Action:** Use `box-shadow` combined with `color-mix(in srgb, var(--accent) 30%, transparent)` to create crisp, adaptive focus rings that match the theme while respecting the component's rounded borders and without causing layout shifts.
