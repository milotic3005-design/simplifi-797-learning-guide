## 2024-05-24 - Layout Thrashing in useScrollSpy
**Learning:** The codebase relies on custom scroll-tracking hooks (like `useScrollSpy`) which perform multiple synchronous DOM queries (`getBoundingClientRect`) on every scroll event, leading to layout thrashing and scroll jank.
**Action:** Always throttle scroll event handlers with `requestAnimationFrame` to decouple DOM reads/writes from the scroll event loop and prevent main thread blocking.
