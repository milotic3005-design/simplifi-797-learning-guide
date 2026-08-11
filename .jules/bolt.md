## 2023-10-27 - [Regex compilation caching]
**Learning:** Compiling dynamic regular expressions on the fly (e.g., inside a render loop or repeated function) is CPU intensive. In `LessonView.jsx`, caching the `RegExp` by the static `keyTerms` array using a `WeakMap` yields a ~200x performance boost by avoiding redundant array mapping, string escaping, and RegExp instantiation on every paragraph.
**Action:** When performing dynamic string mapping and RegExp generation using static lists, always check if the generated `RegExp` can be cached by the input array reference.
