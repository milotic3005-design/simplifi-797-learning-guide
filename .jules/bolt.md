## 2024-06-25 - Scroll Event Performance Bottleneck
**Learning:** The codebase relies on scroll-tracking hooks (like `useScrollSpy` in `LessonView.jsx`) which cause O(n) layout thrashing by calling `getBoundingClientRect()` inside loops.
**Action:** Optimize by caching stationary parent elements layout properties outside of iteration loops and throttling scroll event handlers with `requestAnimationFrame`.
