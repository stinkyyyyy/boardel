## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Keyboard Focus on Squircle and Glassmorphism elements

**Learning:** Standard CSS `outline` can break the visual appeal of squircle and glassmorphism elements because they are often rectangular, which mismatches the visual appearance of components with rounded or squircle border-radiuses.
**Action:** Use `box-shadow` combined with a theme's `--accent` color and `border-color` modifications for `:focus-visible` styles on interactive elements to respect component rounding. Additionally, apply explicit `.tooltip-container:focus-within .tooltip` patterns for custom CSS tooltips since standard pseudo-elements or classes don't natively trigger when a nested button receives focus.
