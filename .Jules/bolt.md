## 2024-05-23 - Memoizing Array Reductions in React
**Learning:** When performing costly array reductions over nested arrays to compute derived metrics in React, doing so unconditionally within the render function wastes CPU cycles.
**Action:** Use `useMemo` to cache the results of these computations, ensuring they only recalculate when their specific dependencies change. Ensure to document the optimization with in-code comments.
