## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Keyboard Focus on Glassmorphism and Tooltips
**Learning:** For components with complex rendering like squircle buttons and glassmorphism, using standard `outline` for `:focus-visible` can look disjointed. Also, tooltips designed around `:hover` fail completely for keyboard-only users.
**Action:** Use `box-shadow` with `color-mix(in srgb, var(--accent) <percentage>%, transparent)` for accessible focus rings without layout shifts. For tooltips, always pair `:hover` triggers with `.tooltip-container:focus-within` and `.tooltip-container button:focus-visible + .tooltip` to guarantee keyboard accessibility.
