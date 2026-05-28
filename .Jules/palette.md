## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Layout-Preserving Focus Indicators & Keyboard Tooltips
**Learning:** Using `box-shadow` combined with `color-mix(in srgb, var(--accent) 50%, transparent)` provides clear, theme-adaptable `:focus-visible` rings on squircle or glassmorphism interactive elements (`.icon-btn`, `.glass-btn`) without triggering layout shifts caused by standard `outline`. Additionally, tooltips implemented via adjacent sibling combinators (`.tooltip-container button:focus-visible + .tooltip`) ensure screen reader compatibility and keyboard operability without relying on the potentially unsupported `:has()` selector.
**Action:** Always prefer `box-shadow` and `color-mix` for focus states on styled interactive elements to maintain layout integrity, and ensure custom tooltips include `:focus-within` or `:focus-visible` triggers for keyboard navigation.
