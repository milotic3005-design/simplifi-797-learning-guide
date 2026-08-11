## 2024-05-14 - RequestAnimationFrame Scroll Event Throttling
**Learning:** `useScrollSpy` uses multiple `getBoundingClientRect()` calls in the scroll event handler. Scroll events can fire very fast. Calling expensive synchronous DOM layout APIs within rapid event handlers causes main thread blocking and jank.
**Action:** Throttle the calculations inside scroll event listeners using `window.requestAnimationFrame`.
