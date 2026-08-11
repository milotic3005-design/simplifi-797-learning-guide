## 2024-06-04 - Scroll Spy Layout Thrashing
**Learning:** The `useScrollSpy` hook causes O(n) layout thrashing by calling `getBoundingClientRect()` on both the root and child elements inside a loop on every unthrottled scroll event.
**Action:** Cache the root element layout properties outside the loop and throttle the scroll event handler with `requestAnimationFrame` (remembering to cancel it in cleanup).
