## 2024-05-18 - RegExp Recompilation in Render Loops
**Learning:** React components frequently rendering dynamic text blocks (like paragraphs in a lesson) were synchronously sorting arrays and compiling heavy regular expressions on every paragraph render. The regex compilation cost grows non-linearly with the length of the terms array.
**Action:** Use a `WeakMap` scoped outside the render cycle, keyed by the immutable data array reference, to cache expensive regex compilations and array sorts without risking memory leaks.
