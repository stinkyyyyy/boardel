## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2023-10-25 - Focus-visible and Color-mix for Keyboard Accessibility
**Learning:** Using `box-shadow` combined with `color-mix` properly highlights focus rings on custom interactive components like `.icon-btn` and `.glass-btn` without causing layout shifts that `outline` might introduce. Adding focus accessibility to tooltips (`:focus-within`, `:focus-visible`) is essential so screen readers and keyboard users get the context of buttons.
**Action:** Always prefer `:focus-visible` over `:focus` to prevent unnecessary highlights on mouse clicks, and use `box-shadow` + `color-mix` for focus rings on squircle and glassmorphism elements. Ensure tooltips trigger on keyboard focus.
