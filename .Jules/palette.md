## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-11 - Keyboard Focus on Interactive and Tooltip Elements

**Learning:** Custom UI components (like glassmorphism and squircle buttons) frequently strip default `outline` focus rings for aesthetic reasons. However, using a styled `box-shadow` with `:focus-visible` ensures strong keyboard accessibility while avoiding layout shifts. Additionally, CSS-based tooltips often miss keyboard focus entirely; adding `:focus-within` and `:focus-visible` pseudo-classes to tooltip containers ensures they appear when their parent target is accessed via keyboard.
**Action:** Combine `box-shadow` styling with `outline: none` for custom focus rings instead of stripping `outline` alone. For interactive elements with tooltips, add `:focus-within` to the container and `:focus-visible` to the target to ensure the tooltip is displayed during keyboard navigation.
