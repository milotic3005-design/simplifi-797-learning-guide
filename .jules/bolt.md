## 2024-05-24 - Identifying Bottleneck in text processing
**Learning:** `renderTermAwareProse` runs O(n) regex matches on every render and builds regex repeatedly. This is a clear bottleneck when text gets long or rendering happens frequently (e.g. from progress state changes or scroll spy).
**Action:** Memoize `renderTermAwareProse` outputs, or precompile the Regex per lesson instead of per paragraph. Wait, React components can use `useMemo` for this.
