## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-05-19 - Adaptive Focus Rings and Tooltip Accessibility
**Learning:** Using `color-mix` with a CSS variable like `var(--accent)` allows for dynamic, adaptable focus rings that work seamlessly across light and dark modes without hardcoding colors. Furthermore, standard `:hover` states on tooltips fail for keyboard users. Combining `:focus-within` and `:has(:focus-visible)` ensures tooltips appear correctly when the trigger element receives keyboard focus.
**Action:** Always implement `:focus-visible` using `box-shadow` and `color-mix` for interactive glassmorphism elements, and ensure tooltip containers include keyboard focus selectors alongside hover states.
