## 2024-05-19 - Scroll Handler Bottleneck
**Learning:** Found a scroll handler in `src/views/LessonView.jsx` (`useScrollSpy` hook) that performs `getBoundingClientRect()` inside a loop on every scroll event without any throttling or requestAnimationFrame. This causes layout thrashing and performance drops.
**Action:** Throttle the `onScroll` handler using `requestAnimationFrame` and cache the stationary `rootRect` outside the iteration loop to optimize performance.
