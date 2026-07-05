## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-07-05 - Visual Disabled State Preservation
**Learning:** When styling functionally disabled action buttons via `:disabled` selectors, using `pointer-events: none` inherently breaks the browser's ability to show the `cursor: not-allowed` indicator.
**Action:** Visually disable buttons by maintaining `pointer-events: auto`, explicitly setting `cursor: not-allowed` along with lowered opacity, and manually resetting `:hover` and `:active` CSS transformations/shadows to simulate an inert visual state.
