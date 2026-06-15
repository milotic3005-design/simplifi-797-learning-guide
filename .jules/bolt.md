## 2024-06-15 - [O(n) Layout Thrashing in Scroll Event Handlers]
**Learning:** During continuous scroll events (`onScroll`), calling layout-triggering properties (like `getBoundingClientRect()`) on a parent container inside a loop iterating over children causes excessive layout thrashing and performance degradation, converting an O(n) loop into a severe bottleneck.
**Action:** Always cache stationary parent properties (e.g., `root.getBoundingClientRect()`, `root.clientHeight`) *outside* the loop before iterating over children, and use `requestAnimationFrame` to throttle rapid scroll events.
