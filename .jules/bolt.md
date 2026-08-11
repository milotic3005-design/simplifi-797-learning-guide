## 2024-05-24 - Layout Thrashing in Scroll Handlers
**Learning:** Found an anti-pattern where stationary parent layout properties (`root.getBoundingClientRect()`) are repeatedly queried inside scroll iteration loops, causing O(n) layout thrashing.
**Action:** Cache stationary parent bounds outside iteration loops and wrap scroll logic in `requestAnimationFrame`.
