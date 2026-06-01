## 2026-06-01 - Layout Thrashing in Scroll Spies
**Learning:** The useScrollSpy hook causes O(n) layout thrashing because it calculates root.getBoundingClientRect() inside a forEach loop on every scroll event.
**Action:** Always cache stationary parent element dimensions outside of iteration loops and throttle scroll handlers with requestAnimationFrame.
