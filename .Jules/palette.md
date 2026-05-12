## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Keyboard Accessibility Focus Rings and Tooltips
**Learning:** Squircle/glassmorphism buttons (`.icon-btn`, `.glass-btn`) require `box-shadow` combined with `color-mix` for `:focus-visible` to ensure focus rings are visible without causing layout shifts, adapting seamlessly to the theme. Tooltips need `:focus-within` and sibling `:focus-visible` selectors (`.tooltip-container button:focus-visible + .tooltip`) to support keyboard users.
**Action:** Always provide custom `:focus-visible` styling for interactive components utilizing `box-shadow` rather than `outline`, and ensure tooltips are navigable by keyboard, not just hover.
