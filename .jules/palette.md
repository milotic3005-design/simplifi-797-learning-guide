## 2024-03-24 - Missing Form Control Associations
**Learning:** Found a recurring pattern in the authentication flow where `input` elements lacked explicit association with their `label` counterparts (missing `id` and `htmlFor`), and dynamic success/error messages were absent from screen reader announcements due to missing ARIA live regions/roles.
**Action:** When adding or updating forms in this design system, enforce `htmlFor`/`id` linking for all fields and use `role="alert"` or `role="status"` on dynamic message containers to ensure semantic accessibility.
