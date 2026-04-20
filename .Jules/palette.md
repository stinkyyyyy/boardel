## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Accessible Focus Rings with Color-Mix

**Learning:** Using `box-shadow` combined with `color-mix(in srgb, var(--accent) 50%, transparent)` provides clear, theme-adaptable focus rings for interactive elements without causing layout shifts, unlike standard `outline` or hardcoded `rgba` values.
**Action:** Consistently apply `box-shadow` with `color-mix` for `:focus-visible` states on squircle or glassmorphism elements to maintain aesthetics while ensuring accessibility.

## 2026-02-12 - Keyboard Accessibility for CSS Tooltips

**Learning:** Tooltips implemented purely with CSS (`:hover`) are inaccessible to keyboard users. They require explicit focus state selectors (`:focus-within` on the container or `:focus-visible` + adjacent sibling selector on the button) to appear during tab navigation.
**Action:** Always include `.tooltip-container:focus-within .tooltip` and `.tooltip-container button:focus-visible + .tooltip` selectors when implementing CSS-based tooltips to ensure they are accessible to keyboard-only users.
