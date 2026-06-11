## 2024-05-18 - Missing ARIA Labels in Auth/User Menus
**Learning:** Core navigation/authentication components (AuthModal.jsx, UserMenu.jsx) often lack basic accessibility features like ARIA labels on icon buttons or semantic input associations, which are critical for screen reader users when managing their accounts.
**Action:** Always verify `aria-label` is present on icon-only buttons (`UserMenu` account toggle, `AuthModal` close button) and inputs have corresponding labels.
