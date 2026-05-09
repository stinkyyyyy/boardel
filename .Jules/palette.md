## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-11 - Focus Visible Styles for Squircle and Glassmorphism Elements
**Learning:** Using `outline` or hardcoded rgba colors for `:focus-visible` styles on components with complex border radii (like squircles) or glassmorphism can cause layout shifts or fail to adapt to themes. Using `box-shadow` combined with `color-mix(in srgb, var(--accent) <percentage>%, transparent)` creates a clear, adaptive, and non-disruptive focus ring that respects the component's geometry and the active theme. Additionally, tooltips must explicitly support keyboard focus via `.tooltip-container:focus-within .tooltip` and `.tooltip-container button:focus-visible + .tooltip` to be accessible to keyboard users.
**Action:** Always prefer `box-shadow` with `color-mix` for focus rings on custom UI elements, and ensure tooltips are explicitly triggered by keyboard focus alongside hover states.
