## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Keyboard Focus Indicators for Glassmorphic Elements
**Learning:** For interactive squircle or glassmorphism elements (`.icon-btn`, `.glass-btn`), native `outline` can cause layout shifting or rendering artifacts. Using `box-shadow` with `color-mix(in srgb, var(--accent) <percentage>%, transparent)` creates a clear, theme-adaptable focus ring without disrupting the layout or requiring hardcoded alpha values.
**Action:** Consistently apply `:focus-visible` states using `box-shadow` and `color-mix` for custom buttons to ensure accessible keyboard navigation.
