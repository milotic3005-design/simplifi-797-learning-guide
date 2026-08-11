## 2026-05-22 - Scroll Layout Thrashing Optimization
**Learning:** Found a performance bottleneck in `useScrollSpy` where `getBoundingClientRect()` was being called repeatedly inside a `forEach` loop during scroll events. Calling DOM measurement methods repeatedly while simultaneously scrolling causes expensive layout thrashing.
**Action:** Extract invariant measurements (like the scroll container's `getBoundingClientRect()`) outside the loop, and use `requestAnimationFrame` to throttle scroll event handlers so we don't calculate layout more often than the browser can paint.
