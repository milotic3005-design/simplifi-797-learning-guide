## 2024-05-24 - React Hooks Rules
**Learning:** `useMemo` cannot be called conditionally. When moving `useMemo` hooks inside components that have early returns (like `if (!lesson) return ...`), the `useMemo` hook MUST be placed *before* the early return.
**Action:** Always check the component for early returns before inserting `useMemo` (or any other React hook) to ensure it is called unconditionally.
