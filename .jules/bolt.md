## 2026-06-10 - Prevent Layout Thrashing in useScrollSpy
**Learning:** Calling `getBoundingClientRect()` inside a `forEach` loop during a scroll event handler causes O(n) layout thrashing, severely degrading scroll performance in React applications.
**Action:** Always cache stable properties like root container bounds outside of iteration loops and throttle scroll handlers using `requestAnimationFrame` with proper cleanup.
