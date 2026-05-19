## 2025-05-19 - Scroll Event Layout Thrashing Prevention
**Learning:** `useScrollSpy` handles scroll position tracking but calculated `root.getBoundingClientRect()` synchronously inside a `.forEach` loop during the `scroll` event. This triggered continuous layout recalculations (layout thrashing) and synchronous React state updates.
**Action:** Always wrap heavy scroll event computations (DOM reads/state updates) in `requestAnimationFrame` and hoist invariant layout reads (like root component rect and clientHeight) outside of loops to minimize reflow triggers.
