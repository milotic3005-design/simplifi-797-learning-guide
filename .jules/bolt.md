## 2024-06-20 - Layout Thrashing in useScrollSpy
**Learning:** The `useScrollSpy` hook causes O(N) layout thrashing by calling `root.getBoundingClientRect()` inside a `forEach` loop iterating over section refs during un-throttled scroll events.
**Action:** Always cache stationary parent layout properties outside of iteration loops and throttle high-frequency scroll handlers using `requestAnimationFrame` with proper cleanup via `cancelAnimationFrame`.
