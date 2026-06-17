## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls

**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.

## 2024-06-17 - Disable Actions to Prevent Confusion

**Learning:** Having actionable buttons (like "Send" for a prompt) visually and functionally available when the required input is empty causes user confusion and unnecessary errors.
**Action:** Interactive action buttons must be functionally disabled (e.g., via `disabled` attribute) and visually disabled in CSS (`opacity: 0.5`, `cursor: not-allowed`) when their required input is empty to provide clear feedback.
