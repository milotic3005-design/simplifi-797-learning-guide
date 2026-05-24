## 2026-05-24 - Optimize ScrollSpy performance
**Learning:** Scroll event handlers doing expensive DOM reads like `getBoundingClientRect()` and `clientHeight` inside loops trigger forced reflows and layout thrashing, becoming major bottlenecks in this architecture.
**Action:** Use `requestAnimationFrame` to throttle scroll events and cache root layout values before looping through child elements to prevent redundant computations.
