## 2026-05-23 - Testing Pure Functions
**Learning:** For pure mapping functions like theme parsers, using exhaustive `assert.deepStrictEqual` matching inside Node.js native test runner provides lightweight, highly reliable coverage.
**Action:** Always prefer `node:test` and `node:assert` for simple JS utility testing when no existing framework is present, keeping it dependency-free.
