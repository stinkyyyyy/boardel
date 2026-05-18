## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2023-10-27 - Keyboard Focus in Glass UI & CSS Tooltips

**Learning:** For interactive elements like `.icon-btn` and `.glass-btn` in a Glass/Acrylic UI, traditional `outline` can break the aesthetic. Using `box-shadow` combined with `color-mix(in srgb, var(--accent) <percentage>%, transparent)` provides clear keyboard focus rings without layout shifts. Furthermore, tooltips relying solely on hover are inaccessible to keyboard users; appending `:focus-within` on the container or `:focus-visible` on the trigger correctly surfaces tooltips during keyboard navigation.
**Action:** When implementing `:focus-visible` styles on squircle/glassmorphism elements, prefer `box-shadow` with `color-mix`. Always ensure tooltip CSS includes keyboard focus states (`:focus-within` or `:focus-visible`).
