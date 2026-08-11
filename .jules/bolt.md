## 2024-06-24 - Initial Memory
**Learning:** Found useScrollSpy doing O(n) layout thrashing inside scroll listener without throttling or requestAnimationFrame caching stationary root dimensions.
**Action:** Always wrap frequent DOM interactions (like scroll tracking) in requestAnimationFrame.
