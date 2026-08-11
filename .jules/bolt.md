## 2024-05-24 - Layout Thrashing in Scroll Handlers
**Learning:** Calling `getBoundingClientRect()` on a parent element inside a loop iterating over children inside a scroll event handler causes severe O(n) layout thrashing.
**Action:** Always cache parent element layout properties (like `getBoundingClientRect()` and `clientHeight`) outside the loop, and throttle scroll handlers using `requestAnimationFrame`.
