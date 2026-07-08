## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-03-05 - Disabled States Should Provide Cursor Feedback
**Learning:** Using `pointer-events: none` on disabled buttons prevents hover states but also unintentionally hides the `cursor: not-allowed` indicator, leaving users confused about why a button isn't clickable.
**Action:** When styling disabled elements, always keep `pointer-events: auto` and explicitly override `:hover` and `:active` CSS state styles (e.g., reset transforms, backgrounds) to safely display the "not-allowed" cursor without triggering visual feedback.
