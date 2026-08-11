## 2024-05-24 - Missing Form Label Associations
**Learning:** Found a recurring pattern in the application where custom styled form elements (like in `AuthModal`) omit explicit `id` and `htmlFor` linkages, relying solely on visual proximity. This degrades accessibility for screen readers and reduces the clickable target area for users.
**Action:** Going forward, always ensure explicit `id` and `htmlFor` bindings are applied to all custom form fields to maintain baseline accessibility and UX interaction.
