## 2024-03-24 - O(n) Layout Thrashing in Scroll Listeners
**Learning:** `getBoundingClientRect()` within a loop inside a `scroll` event handler can cause severe layout thrashing (O(n) layout reads).
**Action:** Always cache parent element layout properties (like `rootRect = root.getBoundingClientRect()`) outside the iteration loop, and use `requestAnimationFrame` to throttle scroll events.
