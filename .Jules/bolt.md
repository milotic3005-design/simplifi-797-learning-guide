## 2024-05-23 - Testing pure functions dependent on large static files

**Learning:** Pure functions dealing with static JSON objects can be mocked cleanly rather than directly injecting the entirety of the production JSON structures when the intent of the test is purely behavior validation and ensuring stability of the structure of returned content against a known shape.

**Action:** Mocks and constants directly reflecting behavior validation were set up explicitly to test against predictable schemas.
