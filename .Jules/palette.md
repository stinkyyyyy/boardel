## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-11 - Custom Tooltip Keyboard Accessibility
**Learning:** Pure CSS custom tooltips utilizing `:hover` on containers lack native keyboard accessibility. Keyboard focus (using `Tab`) stops on the interactive element (e.g., `button`), so tooltip containers must explicitly define `.tooltip-container:focus-within .tooltip` and `.tooltip-container button:focus-visible + .tooltip` to ensure screen reader users and keyboard navigators receive the same helpful visual context as mouse users.
**Action:** Always verify that custom hover states (especially for informational elements like tooltips) have corresponding keyboard focus states (e.g., `:focus-within` or `:focus-visible`) to maintain accessibility parity.
