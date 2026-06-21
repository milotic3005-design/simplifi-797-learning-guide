## 2025-05-18 - Optimized useScrollSpy
**Learning:** Found a specific O(n) layout thrashing pattern in `useScrollSpy` where `getBoundingClientRect()` was being called inside a loop running on every scroll event.
**Action:** Always extract layout-triggering properties outside loops in scroll handlers and use `requestAnimationFrame` to throttle.
