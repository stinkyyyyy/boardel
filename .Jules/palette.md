## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Focus States for Custom Elements

**Learning:** Using `outline` on custom squircle (`border-radius: 10px`) or glassmorphism buttons often causes layout shifts or doesn't match the shape well. Additionally, tooltips that only appear on `:hover` are inaccessible to keyboard users.
**Action:** Use `box-shadow` combined with `color-mix(in srgb, var(--accent) 50%, transparent)` for `:focus-visible` to create clean, adaptive focus rings that respect custom shapes. Always ensure `.tooltip-container` patterns include `:focus-within` and `button:focus-visible + .tooltip` selectors to show tooltips on keyboard focus.
