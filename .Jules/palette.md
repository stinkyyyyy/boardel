## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2023-10-25 - Explicit Focus States for Squircle/Glass UI
**Learning:** Default browser focus outlines (like `outline: auto`) often look broken on custom squircle shapes or glassmorphism backgrounds. Furthermore, tooltips that rely purely on `:hover` are inaccessible to keyboard-only users.
**Action:** When adding custom buttons like `.icon-btn` or `.glass-btn`, always implement an explicit `:focus-visible` state using `box-shadow` combined with `color-mix` to inherit theme colors while maintaining the squircle shape. Make tooltips keyboard-accessible by using `.tooltip-container:focus-within .tooltip` and `.tooltip-container button:focus-visible + .tooltip` (avoiding `:has()` for better compatibility).
