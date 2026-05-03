## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Focus States for Custom Elements
**Learning:** Standard outlines often break the visual design of custom elements like squircles and glassmorphism buttons, leading to them being removed without replacement. `box-shadow` with `color-mix` provides an elegant focus ring that respects borders and transparency without causing layout shifts. Tooltips attached to these buttons also require explicit keyboard support (`:focus-within` or `:has(:focus-visible)`) as they are typically only revealed on hover.
**Action:** When working with squircle or glass components, use `box-shadow` combined with `color-mix(in srgb, var(--accent) 40%, transparent)` for `:focus-visible` styles rather than `outline` or hardcoded alpha values. Ensure wrapping tooltips are triggered by focus as well.
