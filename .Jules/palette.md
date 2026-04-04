## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-04-04 - Keyboard Focus Visibility and Tooltips
**Learning:** Squircle buttons and glassmorphism elements often look bad with standard `outline` focus indicators. Using `box-shadow` to create custom focus rings solves this without causing layout shifts. Additionally, custom tooltips that only appear on `:hover` completely fail for keyboard users unless `:focus-visible` or `:focus-within` selectors are also applied.
**Action:** Always ensure that any interactive elements with custom styling explicitly handle `:focus-visible` states using `box-shadow` or an equivalent non-layout-shifting approach. Automatically map `:hover` states to `:focus-visible` or `:focus-within` for custom tooltips.
