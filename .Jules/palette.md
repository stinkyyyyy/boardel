## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2024-04-15 - Tooltip & Custom Button Accessibility

**Learning:** Tooltips triggered solely by CSS `:hover` fail for keyboard users. Custom button shapes (squircles, glassmorphism) often have their aesthetics broken by default browser `outline` focus indicators, leading developers to improperly remove them without alternatives.
**Action:** Always add `.tooltip-container:focus-within .tooltip` and `.tooltip-container button:focus-visible + .tooltip` to make CSS tooltips accessible via keyboard tab navigation. Use `box-shadow` instead of `outline` for `:focus-visible` to create clean, design-system compliant focus rings that wrap custom shapes correctly.
