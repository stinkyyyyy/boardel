## 2026-02-11 - Semantic Elements simplify Accessibility

**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2024-05-13 - Focus-Visible Ring Styling

**Learning:** Hardcoded pixel `outline` styles often cause layout shifts on complex squircle or glassmorphism components. The `box-shadow` property paired with the modern `color-mix` function allows accessible keyboard focus rings (`:focus-visible`) that inherit from CSS variables without introducing layout jank.
**Action:** Use `box-shadow` and `color-mix(in srgb, var(--accent) 50%, transparent)` when styling accessible focus states for `.icon-btn` and `.glass-btn` UI elements in this repository.

## 2024-05-13 - Accessible Tooltips via Keyboard

**Learning:** Tooltip implementations relying solely on `:hover` block keyboard-only users and screen readers from viewing contextual information.
**Action:** Always pair tooltip display rules with `:focus-within` on the container or `:focus-visible` on the immediate interactive sibling (e.g. `.tooltip-container button:focus-visible + .tooltip`) to ensure keyboard navigability. Avoid complex `:has()` selectors in comma-separated blocks to maintain compatibility.
