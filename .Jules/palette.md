## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2026-07-07 - pointer-events: none ruins cursor hints for disabled items
**Learning:** Adding `pointer-events: none` to a visually disabled button prevents the `cursor: not-allowed` style from rendering when users hover over it, providing less contextual feedback about the disabled state.
**Action:** When styling disabled buttons (e.g. `.btn:disabled`), explicitly override the `:hover` and `:active` styles (e.g., reset transforms, remove background changes, remove box-shadow) while keeping pointer events enabled so the cursor style can be applied.
