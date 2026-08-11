## 2024-06-27 - AuthModal Accessibility Enhancements
**Learning:** Found that custom-built authentication forms (`AuthModal.jsx`) lack native form labeling (`htmlFor`/`id`) and ARIA live regions (`role="alert"`/`role="status"`) for dynamic error and success feedback, leading to poor screen reader experiences.
**Action:** Always ensure form elements have associated IDs and labels, and apply appropriate ARIA roles to dynamic messaging elements in modal components.
