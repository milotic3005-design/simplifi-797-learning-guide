
## 2024-05-18 - Scroll Layout Thrashing Optimization
**Learning:** Found a specific bottleneck in `useScrollSpy` where iterating over sectionRefs and calling `getBoundingClientRect()` inside a `scroll` event handler caused massive DOM layout thrashing. Since `root.getBoundingClientRect()` was being called per-element in the loop, the browser re-calculated layout O(n) times per scroll tick.
**Action:** Always cache bounding rectangles of stationary or parent elements outside of iteration loops, and throttle high-frequency events like `scroll` with `requestAnimationFrame` in React apps relying heavily on scroll-tracking.
