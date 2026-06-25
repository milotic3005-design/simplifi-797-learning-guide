## 2024-05-24 - Scroll-Tracking Throttling & Layout Thrashing
**Learning:** The `useScrollSpy` hook calculates layout properties like `root.getBoundingClientRect()` repeatedly inside an iterative loop on every synchronous scroll event, causing performance bottlenecks and layout thrashing.
**Action:** Throttle the scroll event listener with `requestAnimationFrame`, correctly clear it with `cancelAnimationFrame` in the cleanup function, and cache stationary layout properties like `rootRect` outside the iteration loops.
