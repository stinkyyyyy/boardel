## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-06-06 - Disabled states for empty inputs
**Learning:** Interactive action buttons (e.g., '.icon-btn', '.send-prompt') must be functionally disabled via JavaScript and visually disabled in CSS when their required input is empty, using proper CSS selectors for the disabled state to override default theme styles.
**Action:** Always verify if an action button requires an input and implement a visual and functional disabled state if the input is empty.
