
## 2024-05-19 - Missing ARIA Roles and Form Control Associations in Modals
**Learning:** This application's authentication modals and potentially other form components use visually styled text wrappers instead of semantically correct `<label>` associations (`htmlFor` + `id`), making inputs difficult for screen readers to navigate. Furthermore, dynamically rendered feedback messages lack appropriate `role="alert"` or `role="status"`.
**Action:** Always verify proper `<label htmlFor>` attribute linking for input elements and ensure dynamic messaging (like success/error states) uses semantic ARIA roles.
