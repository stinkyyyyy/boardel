## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2024-05-18 - Visible Alternative for Hidden Keyboard Shortcuts
**Learning:** This app relies on the `Ctrl + Enter` keyboard shortcut to submit prompts, but lacks any visible indicator or clickable alternative to perform this fundamental action. Hidden shortcuts are terrible for discoverability and completely block users on mobile/touch interfaces or users who rely exclusively on pointing devices. This represents a significant accessibility and UX barrier.
**Action:** When implementing primary actions that are triggered via keyboard shortcuts (like `Ctrl + Enter` for sending a message), ensure there is always a visible, interactive control (like a 'Send' button) to trigger the same action. This ensures discoverability and accessibility for all input modalities.
