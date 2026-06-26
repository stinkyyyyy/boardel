## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2024-06-05 - Hidden Keyboard Shortcuts Need Visible Controls
**Learning:** Hidden keyboard shortcuts (like Ctrl+Enter for sending prompts) are not discoverable and lack accessibility for users relying on pointer devices or visual cues.
**Action:** Always provide a corresponding visible, interactive UI control (e.g., a "Send" button) for any hidden keyboard shortcuts to ensure full accessibility and discoverability.
## 2023-10-25 - Avoid `display: none` for hover-revealed interactive elements
**Learning:** For hover-revealed interactive elements (like row actions or tooltips), avoid using `display: none` as it inherently prevents keyboard focus and breaks accessibility.
**Action:** Instead, visually hide elements using `opacity: 0` and `pointer-events: none`, and reveal them with `opacity: 1` and `pointer-events: auto` upon both `:hover` and `:focus-within` on the parent container.
