## 2024-05-18 - Layout Thrashing in useScrollSpy
**Learning:** The `useScrollSpy` hook causes severe layout thrashing because it queries `root.getBoundingClientRect()` repeatedly inside a loop that is executed on every scroll event. This can cause performance bottlenecks due to repeated DOM queries triggering synchronous reflows.
**Action:** Cache the bounding rect outside the loop and throttle the scroll event handler with `requestAnimationFrame` to prevent layout thrashing and align calculations with browser repaints.
