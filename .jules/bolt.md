## 2024-05-24 - Layout Thrashing in useScrollSpy
**Learning:** `getBoundingClientRect` inside a tight `forEach` loop within a raw scroll event handler caused massive performance bottlenecks due to layout thrashing.
**Action:** Throttle the scroll handler with `requestAnimationFrame` and hoist the parent container's `getBoundingClientRect` call out of the child loop to prevent redundant layout computations.
