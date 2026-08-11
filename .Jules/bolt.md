## 2024-05-18 - Avoid Layout Thrashing in Scroll Hooks
**Learning:** Calling `getBoundingClientRect()` inside a `forEach` loop on every scroll event (e.g., in a `useScrollSpy` hook) causes severe layout thrashing and blocks the main thread.
**Action:** Throttle scroll handlers using `requestAnimationFrame` and hoist layout queries (like getting the root bounding rect) outside of loops to compute them only once per frame.
