## 2024-05-24 - Layout thrashing in useScrollSpy
**Learning:** The scroll tracking pattern in `useScrollSpy` computes layout information repeatedly during the section loop, causing excessive main-thread block times during smooth scrolling.
**Action:** Always hoist root layout queries (`root.getBoundingClientRect()`) out of intersection loops and wrap the listener in `requestAnimationFrame`.
