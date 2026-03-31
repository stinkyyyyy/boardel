## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-03-31 - Focus Visible Styles for Squircle/Glass Elements

**Learning:** Using `outline` for focus indicators on elements with non-standard border radii (like squircles) or glassmorphism can break the visual design or cause layout shifts.
**Action:** Use `box-shadow` combined with a design system variable like `--accent` for `:focus-visible` pseudo-classes on interactive `.icon-btn` and `.glass-btn` elements to provide clear keyboard focus rings without compromising the visual aesthetic.
