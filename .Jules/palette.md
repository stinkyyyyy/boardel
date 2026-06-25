## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-08-01 - Retaining Cursor Feedback on Disabled Buttons
**Learning:** Using `pointer-events: none` on disabled buttons prevents the `cursor: not-allowed` style from rendering, removing valuable visual feedback that an element is unclickable.
**Action:** When styling disabled buttons, avoid `pointer-events: none`. Instead, explicitly reset `:hover` and `:active` styles (e.g., background, transform, box-shadow) while letting the button handle pointer events naturally to show the restricted cursor.
