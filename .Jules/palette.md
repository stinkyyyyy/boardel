## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-08-14 - Empty Inputs Require Disabled Action Buttons
**Learning:** Interactive action buttons (like sending a prompt) must be functionally disabled via JavaScript and visually disabled in CSS (`opacity: 0.5`, `cursor: not-allowed`) when their required input is empty. This prevents user confusion, avoids submitting empty data, and clearly signals that an action is currently unavailable.
**Action:** Always tie the `disabled` state of submission buttons to the validation state (e.g., `trim().length > 0`) of their associated input fields, and ensure corresponding CSS rules remove hover effects.
