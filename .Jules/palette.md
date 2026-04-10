## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2024-04-10 - Accessible Keyboard Focus for Glassmorphism
**Learning:** Using `outline` for `:focus-visible` states on elements with squircle borders (like `.icon-btn`) or glassmorphism effects (like `.glass-btn`) often breaks visual consistency and can cause layout shifts or awkward corners.
**Action:** Use `box-shadow` combined with `outline: none` and a prominent theme color (like `--accent`) for interactive elements to ensure clear, custom keyboard focus indicators that respect element shapes and maintain the glass UI aesthetic.
