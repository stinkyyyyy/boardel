## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.
## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## $(date +%Y-%m-%d) - Focus indicators
**Learning:** Tooltips should respond to \`:focus-within\` and \`:focus-visible\` on their parent container to ensure keyboard users can access the tooltip text. Outline shifts layout or doesn't match squircle elements well, so \`box-shadow\` with \`color-mix\` is a better pattern for \`:focus-visible\` indicators on glass buttons.
**Action:** Use \`box-shadow\` with \`color-mix(in srgb, var(--accent) 50%, transparent)\` for focus indicators instead of outline on rounded/interactive elements, and bind tooltips to keyboard focus states.
