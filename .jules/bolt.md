## 2024-03-01 - Prevent O(N) layout thrashing inside scroll hooks
**Learning:** Found a performance bottleneck where `getBoundingClientRect()` was being called on a stationary parent element (`scrollEl.current`) *inside* a `forEach` loop iterating over section elements on every `requestAnimationFrame` tick, causing O(N) layout thrashing.
**Action:** Extract invariant properties like `root.getBoundingClientRect()` and `root.clientHeight` out of loops inside scroll or resize event handlers.
