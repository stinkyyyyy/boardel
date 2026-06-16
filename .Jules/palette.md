## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-06-16 - Dynamic Disabled States & Tooltip Keyboard A11y
**Learning:** Interactive elements dependent on input (like a send button) need clear visual and functional disabled states to prevent user confusion. Additionally, hover-revealed tooltips must be accessible to keyboard users to convey crucial functionality hints.
**Action:** Always dynamically toggle the `disabled` property based on input state, apply clear `:disabled` visual styles (`opacity: 0.5`, `cursor: not-allowed`), and ensure tooltips appear on `:focus-within` and `:focus-visible`.
