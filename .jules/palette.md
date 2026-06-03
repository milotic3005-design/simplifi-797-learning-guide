## 2026-06-03 - Associated labels with inputs
**Learning:** Found that AuthModal form inputs were missing `id` attributes and `htmlFor` on labels. While visual users can understand the context, screen readers rely on these explicit associations.
**Action:** Always add `id` and `htmlFor` attributes when creating forms to improve screen reader experience and increase the clickable area for users.
