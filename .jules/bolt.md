## 2024-05-18 - Scroll-tracking Layout Thrashing
**Learning:** Found a performance bottleneck in `useScrollSpy` where `getBoundingClientRect()` was being called inside a `.forEach` loop on every scroll event, causing layout thrashing and high CPU usage during scrolling.
**Action:** Move root-level DOM queries outside of loops and throttle high-frequency scroll handlers using `requestAnimationFrame`.
