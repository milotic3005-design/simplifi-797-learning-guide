## 2024-05-25 - Form Accessibility in AuthModal
**Learning:** Found that key forms like the AuthModal lacked explicit label associations (`htmlFor` mapping to `id`). This is a common pattern to check for in other generic UI components like `ModuleCard` or any newly created views with forms.
**Action:** When working on generic forms in this design system, always verify that `htmlFor` and `id` are paired for all inputs to ensure screen reader compatibility.
