## 2024-05-14 - Initialization\n**Learning:** Initializing bolt journal.\n**Action:** Keep learning.

## 2024-05-14 - ScrollSpy Layout Thrashing
**Learning:** Scroll event handlers like `useScrollSpy` can cause layout thrashing if layout reads (like `getBoundingClientRect`) for parent stationary elements are placed inside iteration loops. This turns a simple scroll calculation into an O(n) layout thrashing operation.
**Action:** Always throttle scroll events with `requestAnimationFrame`, ensure it is cleaned up on unmount, and hoist any stationary layout reads outside the loop.
