## 2025-02-14 - AuthModal Accessibility Fixes
**Learning:** Found inputs in the AuthModal that lack `id` and `htmlFor` attributes on their corresponding labels. Also, the checkbox in `ModuleCard.jsx` has no aria-label or accessible text.
**Action:** Always verify that input fields have correct associations with labels, either through `id`/`htmlFor` or by nesting. Add `aria-label` to form elements without visible text.
