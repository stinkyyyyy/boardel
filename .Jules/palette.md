## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2026-02-12 - Visible Controls for Keyboard Shortcuts
**Learning:** While keyboard shortcuts (like Ctrl+Enter) provide great power-user efficiency, failing to pair them with an explicit, visible UI control (like a "Send" button) creates a discoverability barrier and limits accessibility for users navigating via pointer devices or touch.
**Action:** Always ensure that hidden keyboard shortcuts have a corresponding visible, interactive, and accessible UI element available.
