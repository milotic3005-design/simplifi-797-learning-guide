## 2024-07-05 - Scroll Spy Layout Thrashing
**Learning:** The architecture uses `useScrollSpy` hooks that cause severe layout thrashing (O(n) calls to `getBoundingClientRect()` inside a synchronous scroll listener) when calculating reading progress on long lesson views.
**Action:** Throttle `onScroll` using `requestAnimationFrame`, cache root bounding rect calculations outside the DOM iteration loop, and ensure `cancelAnimationFrame` is called on cleanup to prevent memory leaks.
