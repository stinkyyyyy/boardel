## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2024-05-21 - Keyboard Focus for Glassmorphism & Tooltips
**Learning:** Default browser focus outlines break the visual aesthetic of glassmorphism elements and squircle buttons by introducing hard, layout-shifting borders. Additionally, hover-only tooltips render keyboard navigation effectively blind to icon-only buttons.
**Action:** Use `box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 50%, transparent)` combined with `outline: none` for `:focus-visible` on interactive glass/squircle components to provide clear, theme-adaptable focus rings without layout shifts. For tooltips, always pair `:hover` selectors with `:focus-within` and `button:focus-visible + .tooltip` to ensure screen-reader and keyboard-only users receive equivalent context.
