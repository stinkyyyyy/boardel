## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-08-01 - Disabled states need cursor and visual feedback
**Learning:** Adding functional \`disabled\` state handling to action buttons (like Send Prompt) prevents confusion when required input is missing. Using \`:disabled\` in CSS alongside \`opacity: 0.5\` and \`cursor: not-allowed\` creates clear visual boundaries, but \`pointer-events: none\` should be avoided since it prevents the \`not-allowed\` cursor from appearing. Explicitly nullifying hover/active effects maintains the disabled appearance.
**Action:** Always visually disable interactive buttons when their corresponding input is invalid or empty, using opacity and cursor changes rather than hiding them or removing pointer events entirely.
