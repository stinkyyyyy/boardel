## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-03-29 - Focus States on Custom Shaped Buttons
**Learning:** Using `outline` for focus states on elements with `border-radius` (like squircles or pill-shaped buttons) can sometimes produce mismatched corners or layout shifts. A solid `box-shadow` using the primary accent color creates a more uniform and visually appealing focus ring that matches the button's shape perfectly.
**Action:** Use `box-shadow` instead of `outline` for `:focus-visible` states on custom styled elements like `.icon-btn` and `.glass-btn` to maintain aesthetic consistency while ensuring keyboard accessibility.
