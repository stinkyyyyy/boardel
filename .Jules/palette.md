## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-03-26 - Keyboard Focus Rings on Glassmorphism

**Learning:** Standard `outline` CSS for focus rings can break the aesthetics of squircle and glassmorphism elements like `.icon-btn` and `.glass-btn`, sometimes causing subtle layout shifts. Using `box-shadow` combined with `outline: none;` on `:focus-visible` states provides a clean, accessible focus ring that respects the element's border radius and visual style.
**Action:** Always use `box-shadow` with the `--accent` variable for `:focus-visible` styles on interactive elements in this application to preserve the intended design while ensuring keyboard accessibility.
