## 2024-03-24 - Semantic Form Accessibility
**Learning:** Found an accessibility issue pattern specific to this app's components: inputs within forms were missing `id` attributes and their matching `htmlFor` associations in `<label>` tags. Also, dynamic error/success message elements were missing appropriate ARIA roles (`role="alert"` and `role="status"`).
**Action:** When working on form components in this codebase, explicitly ensure semantic input/label linkages via `id`/`htmlFor` and utilize ARIA live region roles (`alert` and `status`) for dynamic feedback messages.
