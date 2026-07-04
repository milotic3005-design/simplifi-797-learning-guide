## 2024-05-14 - AuthModal Accessibility Enhancements
**Learning:** React form inputs without matching `id` and `htmlFor` attributes break screen reader experiences, and missing ARIA roles on dynamic UI messages prevents screen readers from announcing critical errors and success states automatically.
**Action:** Always ensure that form inputs have correctly associated `<label htmlFor>` and `<input id>` attributes, and that dynamic UI messages use semantic ARIA roles (e.g., `role="alert"` or `role="status"`).
