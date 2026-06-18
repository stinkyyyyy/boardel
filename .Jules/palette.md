## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-06-18 - Disable interactive actions when inputs are empty
**Learning:** Interactive action buttons (like the send prompt button) should be functionally disabled and visually distinct (e.g., lower opacity, cursor not-allowed) when the user input they rely on is empty to avoid confusion and invalid operations.
**Action:** When adding or modifying interactive UI components that depend on input, automatically disable the action trigger when the input is empty or invalid. Include both functional (JavaScript disabled state) and visual (CSS opacity, pointer-events, cursor) disabled states.
