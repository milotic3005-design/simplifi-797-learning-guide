## 2024-06-25 - Layout Thrashing in Scroll Spies
**Learning:** Calling `root.getBoundingClientRect()` inside a `.forEach` loop over child elements causes O(n) layout thrashing during scroll events, which can severely impact performance.
**Action:** Cache stationary parent properties like `root.getBoundingClientRect()` and `root.clientHeight` outside of the loop, and wrap the scroll event handler in `requestAnimationFrame` to decouple execution from scroll event frequency.
