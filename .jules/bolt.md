## 2026-06-18 - ScrollSpy Layout Thrashing Optimization
**Learning:** Found a specific layout thrashing pattern in `useScrollSpy` where `root.getBoundingClientRect()` was called repeatedly inside a `forEach` loop during every scroll event, causing O(n) layout recalcs.
**Action:** When working with scroll spy patterns or loops querying layout properties (like `getBoundingClientRect` or `clientHeight`), always cache stationary parent container dimensions outside the loop and throttle scroll event handling via `requestAnimationFrame` to prevent main thread blocking.
