## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-05-18 - Keyboard Accessible Squircle Focus Rings and Tooltips
**Learning:** Hardcoded pixel `box-shadow` styles for focus rings break visual design on squircle (rounded corner) button elements and glassmorphic backgrounds. Also, tooltips appearing on `hover` naturally exclude keyboard users.
**Action:** Use CSS `color-mix(in srgb, var(--accent) 50%, transparent)` combined with `box-shadow` for focus states to create adaptable focus rings that respect custom rounded corners. Additionally, attach `visibility: visible` tooltip rules to `.tooltip-container:focus-within` and `.tooltip-container:has(:focus-visible)` to intrinsically support keyboard tabbing navigation without changing existing markup.
