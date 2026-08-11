## 2025-05-10 - Scroll Spy Re-renders Require Careful Memoization
**Learning:** In components with continuous scrolling interactions (like `LessonView` using `useScrollSpy`), child components (like `LessonSection`) will re-render frequently. Expensive text processing operations (regex parsing, mapping over text to render tooltips) inside these children will block the main thread and hurt scroll performance if not properly memoized.
**Action:** When working on components that react to scroll position, aggressively memoize expensive derived state and render blocks inside child components to prevent UI stutter.

## 2025-05-10 - Package Manager Caution
**Learning:** Running `pnpm install` in some environments may generate a large `pnpm-lock.yaml` file that wasn't previously tracked or intended to be committed.
**Action:** Always verify `git status` after dependency operations to ensure unintended files (like lockfiles) aren't accidentally staged or committed. Remove them (e.g., `rm -f pnpm-lock.yaml`) if they are generated as side-effects.
