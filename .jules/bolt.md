## 2024-03-24 - Hoisting DOM measurements in scroll handlers
**Learning:** Found an architecture bottleneck in `useScrollSpy` where `root.getBoundingClientRect()` was evaluated repeatedly inside a `forEach` loop iterating over section refs during a scroll event. This causes significant layout thrashing on every scroll tick.
**Action:** When working with scroll event handlers and `getBoundingClientRect()`, always ensure static layout measurements relative to the scroll view are hoisted outside of loops, and throttle the event handler using `requestAnimationFrame`.
