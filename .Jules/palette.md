## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-06-05 - Visual and Functional Disabled Action Buttons
**Learning:** For interactive action buttons (like the `send-prompt` button), relying solely on `pointer-events: none` for visual disabled states prevents the `cursor: not-allowed` indicator from appearing. Furthermore, these buttons need explicit dynamic JS handling to correctly mirror input state.
**Action:** Visually disable action buttons by reducing `opacity`, setting `cursor: not-allowed`, and explicitly resetting `:hover`/`:active` state transformations, avoiding `pointer-events: none`. Dynamically toggle the `disabled` boolean attribute using JavaScript based on user input to handle both functional and visual states cleanly.
