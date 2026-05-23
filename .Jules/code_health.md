## 2024-05-23 - Mocking static data instead of using source JSON imports for tests

**Learning:** Pure functions dealing with static JSON objects can be mocked cleanly rather than directly injecting the entirety of the production JSON structures when the intent of the test is purely behavior validation and ensuring stability of the structure of returned content against a known shape. Doing so avoids test brittleness if the underlying static JSON files change due to updates (e.g. curriculum data updates) rather than code logic updates.

**Action:** Mocks and constants directly reflecting behavior validation were set up explicitly to test against predictable schemas. Production variable deletion and module imports modification was reverted as they add unnecessary regressions.
