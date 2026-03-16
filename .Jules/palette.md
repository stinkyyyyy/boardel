## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2026-03-16 - Focus Visible Styling
**Learning:** For desktop applications or complex web apps designed heavily for mouse usage, interactive elements often lack a clear focus ring, creating poor keyboard accessibility. Setting `box-shadow` or `outline` in `:focus-visible` pseudo-class preserves native mouse click interactions while making the application navigable by keyboard.
**Action:** Always verify `.icon-btn` and `.glass-btn` and similar custom interactive component classes provide a clear, high-contrast `:focus-visible` ring.
