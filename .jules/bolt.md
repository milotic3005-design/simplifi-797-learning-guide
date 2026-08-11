
## 2023-10-27 - [Scroll Event Layout Thrashing]
**Learning:** Scroll events bound to React state updates can cause massive O(n) layout thrashing if `getBoundingClientRect()` or `clientHeight` is called inside a loop that measures multiple DOM elements (e.g., sections). This is especially problematic in long views like `LessonView`.
**Action:** When tracking scroll progress or active sections, throttle the scroll handler using `requestAnimationFrame`, cache static/root dimensions outside the element measurement loop, and ensure `requestAnimationFrame` is properly cancelled in the React cleanup function to avoid memory leaks.
