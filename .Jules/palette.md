## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2025-02-13 - Focus Styles on Glassmorphism UI
**Learning:** Standard `outline` styles for focus indicators break the visual continuity of rounded (squircle) and glassmorphic UI elements (like `.icon-btn` and `.glass-btn`), causing undesirable layout shifts or clipping.
**Action:** Use `box-shadow` combined with the theme's `--accent` variable and `outline: none;` on `:focus-visible` to implement clear, accessible keyboard focus rings that respect custom element shapes and padding.
