## 2024-06-19 - Improved AuthModal Accessibility
**Learning:** Adding explicit IDs and mapping them to `htmlFor` in labels helps ensure that authentication forms are immediately comprehensible for users employing screen readers. Form state messages should also use ARIA roles like `alert` and `status` to provide immediate auditory feedback.
**Action:** Always verify that input fields in forms have associated labels, and dynamic UI messages have appropriate ARIA roles.
