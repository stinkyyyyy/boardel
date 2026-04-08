## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-11 - Focus Visible on Glass/Squircle UI
**Learning:** Using the native `outline` property for `:focus-visible` can cause layout shifts or look unpolished on non-rectangular elements (like squircles or glassmorphism containers). Custom tooltip containers also often lack keyboard focus support because they rely purely on `:hover`.
**Action:** Use `box-shadow` with the primary accent color for `:focus-visible` states on custom-shaped elements to maintain design consistency without shifting layout. Ensure tooltips trigger on `:focus-within` and button `:focus-visible`.
