## 2024-05-24 - React useId hook for Accordion ARIA
**Learning:** React 18+'s `useId` hook is a very safe and clean way to generate unique IDs for `aria-controls` / `id` associations inside repeatable components like ModuleCards. It prevents ID collisions when multiple instances of the component exist on the page.
**Action:** When implementing ARIA attributes that require ID matching (like `aria-controls`, `aria-describedby`, or `aria-labelledby`) in repeatable React components, always utilize `useId()` instead of hardcoded strings or manual counters.
