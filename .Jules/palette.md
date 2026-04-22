## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2025-02-12 - Pairing :focus-visible with keyboard-accessible tooltips
**Learning:** Adding custom focus states (like using box-shadow for glassmorphism aesthetics) fixes keyboard navigation visibility, but for icon-only buttons, it's insufficient if tooltips only appear on mouse hover. You must pair button `:focus-visible` states with CSS rules to trigger tooltip visibility (e.g., `:focus-within` on the container or `button:focus-visible + .tooltip`) so keyboard users know what the button does.
**Action:** Whenever implementing custom `:focus-visible` styles on icon-only buttons, always ensure their associated tooltips have corresponding keyboard focus triggers.
