## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-07-25 - Disabled button cursor accessibility
**Learning:** When styling disabled buttons, using `pointer-events: none` prevents the cursor from rendering, masking the `cursor: not-allowed` indicator.
**Action:** Explicitly override `:hover` and `:active` styles (resetting background, transform, box-shadow, and color) for `:disabled` buttons while keeping pointer events enabled to ensure the `not-allowed` cursor is visible.
