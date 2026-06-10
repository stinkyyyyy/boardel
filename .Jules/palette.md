## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls

**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-10-24 - Provide Clear Visual Feedback for Disabled Interactive Elements
**Learning:** A missing disabled state for action buttons (like a 'Send' button with an empty input) leaves users confused about whether an action is available or processing.
**Action:** Always disable primary action buttons when the required input is missing and ensure distinct visual styling (`opacity`, `cursor: not-allowed`, no hover effects) to provide clear feedback.
