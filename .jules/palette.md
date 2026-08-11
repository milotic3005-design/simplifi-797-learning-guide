## 2024-05-18 - Missing label associations in AuthModal
**Learning:** Found that AuthModal.jsx is missing `<label htmlFor>` and `<input id>` associations for Email and Password fields, causing screen readers to potentially fail to announce the field names properly when focusing inputs.
**Action:** Add proper `id` and `htmlFor` attributes to form fields in `AuthModal.jsx`. Check other forms for similar missing associations.
