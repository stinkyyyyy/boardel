## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.

## 2024-05-18 - Disabled Action Buttons Visual Feedback
**Learning:** For interactive action buttons (like `.icon-btn`, `.send-prompt`), disabling them to prevent empty submissions is critical for UX, but using `pointer-events: none` prevents `cursor: not-allowed` from displaying.
**Action:** When styling disabled buttons, explicitly apply `opacity: 0.5` and `cursor: not-allowed` while overriding `:hover` styles to maintain static appearance, and ensure the selectors have sufficient specificity to override theme-specific rules (like `#prompt-area.dark-mode .icon-btn:disabled:hover`).
