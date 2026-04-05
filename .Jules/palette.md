## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2025-04-05 - Focus Visibility and Tooltips for Keyboard Navigation

**Learning:** Keyboard-only users need visual cues (focus rings) and accessible context (tooltips) just as mouse users do. Using `box-shadow` for `:focus-visible` prevents layout shifts that `outline` might cause on custom squircle/glassmorphism buttons. Additionally, mapping `:focus-within` on tooltip containers and `:focus-visible` on tooltip-triggering buttons ensures custom tooltips become visible during keyboard navigation.
**Action:** Always implement `:focus-visible` using `box-shadow` for interactive elements and ensure CSS-driven tooltips respond to `:focus-within` and `:focus-visible` pseudo-classes.
