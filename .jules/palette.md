## 2024-05-26 - Accessibility Form Improvements
**Learning:** Found that AuthModal input elements lacked proper `id` properties associated with `htmlFor` on the label elements. This is critical for screen reader compatibility on inputs. Furthermore, dynamically rendered elements like errors and success messages lacked `role="alert"` and `role="status"`.
**Action:** Always verify that every custom form input has a paired `id` and `<label htmlFor>` attribute and use ARIA live regions/roles for error and success popups.
