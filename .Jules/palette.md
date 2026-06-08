## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.

## 2024-06-08 - Keyboard Accessible Tooltips and CSS Validation
**Learning:** Tooltips must be accessible via keyboard navigation. When implementing custom tooltips, use `:focus-within` on the container or `:focus-visible` on the button trigger to show the tooltip. Avoid using `:has()` in comma-separated selector lists (e.g., `a:hover, b:has(c)`) because if a browser doesn't support `:has()`, it invalidates the entire selector rule, breaking hover functionality as well.
**Action:** Always test tooltips with keyboard (Tab) navigation and separate fallback CSS rules for focus states to ensure robust browser compatibility without relying on unsupported pseudo-classes.
