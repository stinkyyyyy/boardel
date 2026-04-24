## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Keyboard Accessibility for Custom Buttons and Tooltips

**Learning:** Tooltips must explicitly support keyboard navigation via `:focus-within` or `:focus-visible` to be accessible. Custom squircle and glassmorphism buttons should use `box-shadow` with `color-mix` for focus rings to avoid layout shifts and maintain theme adaptability, instead of standard `outline` or hardcoded rgba values.
**Action:** Always add explicit keyboard focus indicators to custom interactive elements, and ensure their associated tooltips trigger on keyboard focus as well as pointer hover.
