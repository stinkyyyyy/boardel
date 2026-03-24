## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-11 - Glass UI Component Keyboard Focus Rings and Tooltips Accessibility

**Learning:** Elements relying on `:hover` for crucial interactive information (like tooltips on icon-only buttons) prevent keyboard users from accessing context. Furthermore, squircle shapes native `outline` can cause layout shifts when used for focus indication.
**Action:** Utilize `:focus-within` and `:focus-visible` to supplement `:hover` for CSS tooltips. Also, use an inner or well-styled `box-shadow` for focus indicators instead of `outline` to maintain design integrity with irregular border radii without causing reflows.
