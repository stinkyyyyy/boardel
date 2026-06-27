## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-06-27 - Disabled action buttons need visual clarity
**Learning:** For interactive elements like '.icon-btn', simply styling them with 'pointer-events: none' to appear disabled removes the 'not-allowed' cursor, which confuses users. Also, just adding 'disabled' attribute is not enough if they are not functionally updated based on dependencies (like a text input).
**Action:** Visually disable action buttons using 'opacity: 0.5', 'cursor: not-allowed', and explicitly override ':hover'/':active' states, keeping 'pointer-events' enabled. Simultaneously, functionally disable them via JS when required input is missing.
