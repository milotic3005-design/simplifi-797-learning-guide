## 2024-05-24 - Scroll-Spy Performance Optimization
**Learning:** The application uses scroll-tracking hooks (like `useScrollSpy`) which calculate intersection points using `getBoundingClientRect()` on every scroll event. In React, this causes severe layout thrashing and main thread blocking, which is a key performance bottleneck for this specific codebase architecture.
**Action:** Always wrap `onScroll` calculations that query the DOM (like `getBoundingClientRect` or `scrollTop`) inside `requestAnimationFrame` to decouple DOM reads from scroll event frequency and prevent layout thrashing.
