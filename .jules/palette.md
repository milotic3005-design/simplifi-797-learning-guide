## 2023-10-27 - Auth Modal Accessibility
**Learning:** React form elements inside modals often lack fundamental accessibility linkages, specifically `htmlFor`/`id` combinations on inputs and semantic ARIA roles on dynamic status/error messages.
**Action:** Always verify form inputs inside Auth Modals have explicit `htmlFor` and `id` bindings, and ensure dynamically rendered status/error messages utilize `role="alert"` or `role="status"` to support screen readers.
