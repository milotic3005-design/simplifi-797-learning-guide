## 2026-05-15 - Scroll Spy Layout Thrashing
**Learning:** Found a specific performance bottleneck where the `useScrollSpy` hook recalculates `getBoundingClientRect()` on the scroll container inside a loop on every scroll event, causing layout thrashing. Furthermore, text processing functions like `renderTermAwareProse` execute on every scroll-induced re-render.
**Action:** Throttled scroll handlers using `requestAnimationFrame`, moved the scroll container DOM query outside the loop, and memoized expensive text processing in child components using `useMemo`.
