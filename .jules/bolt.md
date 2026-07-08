## 2024-05-18 - Scroll-tracking layout thrashing
**Learning:** Found a performance bottleneck in `useScrollSpy` where `root.getBoundingClientRect()` was called inside a `forEach` loop during the `scroll` event, causing O(n) layout thrashing.
**Action:** Always cache stationary parent elements' layout properties outside of iteration loops and throttle scroll event handlers with `requestAnimationFrame`.
