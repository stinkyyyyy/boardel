## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2024-06-05 - Avoid display: none for hover-revealed actions
**Learning:** Using `display: none` to hide elements (like edit/delete buttons) that are revealed on hover breaks keyboard accessibility because hidden elements cannot receive focus.
**Action:** Use `opacity: 0` and `pointer-events: none` to visually hide interactive elements, and reveal them (opacity: 1, pointer-events: auto) using both `:hover` and `:focus-within` on the container so they remain accessible to keyboard and screen reader users.
