## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2024-12-25 - Focus-Visible states for Tooltips and Glassmorphic Elements
**Learning:** Tooltips built with `.tooltip-container` using `:hover` fail to render during keyboard navigation. Additionally, using standard `outline` for `:focus-visible` on glassmorphic elements (`.glass-btn`, `.icon-btn`) can result in undesirable layout shifts or clip visually.
**Action:** Always append `.tooltip-container:focus-within .tooltip` and `.tooltip-container button:focus-visible + .tooltip` to ensure tooltips are accessible via keyboard. For glass UI components, use `box-shadow` combined with `color-mix(in srgb, var(--accent) 50%, transparent)` rather than `outline` to provide clear keyboard focus rings without layout issues.
