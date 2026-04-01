## 2026-02-11 - Semantic Elements simplify Accessibility
**Learning:** Converting custom `div` dropdown items to `button` elements automatically provides correct role and keyboard activation, reducing the need for custom JS event handlers for Enter/Space keys.
**Action:** Always prefer native semantic elements over ARIA-fied `div`s when refactoring UI components.

## 2024-05-14 - Custom Shapes Need Custom Focus Rings
**Learning:** Native `outline` often ruins the aesthetics of squircle and glassmorphism elements, leading to inaccessible missing focus states. Tooltips also need explicit keyboard focus support since they don't trigger on native focus.
**Action:** Always implement `:focus-visible` using `box-shadow` and `--accent` for `.icon-btn` and `.glass-btn`. Ensure tooltips use `:focus-within` and `:focus-visible` to support keyboard navigation.
