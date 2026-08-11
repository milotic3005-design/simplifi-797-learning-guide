## 2024-05-07 - Form Input Labels
**Learning:** Found an accessibility issue pattern in the `AuthModal` component where inputs were missing `id` and labels were missing `htmlFor`, meaning they were not properly associated for screen readers.
**Action:** Always ensure `<label>` and `<input>` pairs have correctly matching `htmlFor` and `id` attributes.
