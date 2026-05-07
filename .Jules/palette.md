## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-05-07 - Keyboard Accessibility for Tooltips and Buttons
**Learning:** Tooltips relying solely on `:hover` exclude keyboard users. Adding `:focus-within` and `:focus-visible` ensures that tab-navigation triggers tooltip visibility, and custom focus rings (using `box-shadow`) are essential for `.icon-btn` and `.glass-btn` clarity.
**Action:** Consistently pair `:hover` with `:focus-visible` styles for interactive elements, and verify keyboard navigation via standard test tools like Playwright.
