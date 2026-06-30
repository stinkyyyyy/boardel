## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2026-02-23 - Interactive Elements Need Clear Disabled States
**Learning:** Interactive action buttons (like sending a prompt) that require input must be functionally and visually disabled when their required input is empty. This prevents user confusion from clicking a button that seemingly does nothing. Using `opacity: 0.5` and `cursor: not-allowed` without `pointer-events: none` ensures the cursor still updates to provide clear feedback.
**Action:** Always dynamically toggle the `disabled` property on action buttons based on their required input, and explicitly style `:disabled` states to be visually distinct (e.g., lower opacity, not-allowed cursor) while overriding `:hover` and `:active` styles to prevent interaction cues.
