## Product Quality Audit

This pass focused on practical UX/accessibility quality without changing
existing routing or data flow.

- High-level goal: improve keyboard flow and semantic anchor behavior while
  keeping the current page structure intact.

### Completed Improvements
- Added a global skip link to the app shell and wired it to the main content target.
- Made each top-level route container keyboard-focusable (`id="page-main"`,
  `tabIndex={-1}`) so skip links and route transitions can move focus reliably.
- Added focus/announcement behavior on route change (`document.title` now reflects
  current page name).
- Applied the same `page-main` landmark behavior in route-level error states,
  including the error boundary and loading/404 fallbacks.

### Files Changed
- `src/App.tsx`
- `src/components/MethodologyPage.tsx`
- `src/components/global/JourneyPage.tsx`
- `src/components/global/GlobalAtlas.tsx`
- `src/components/expansions/ExpansionEdition.tsx`
- `src/components/machines/MachineArchive.tsx`
- `src/components/DetroitEdition.tsx`
- `src/components/ErrorBoundary.tsx`

### Verification
- `npm.cmd run verify` ✅
- `npm.cmd run test:e2e` ✅

### Next Audit Candidates
- Add automated accessibility checks (`@axe-core/playwright` on critical routes).
- Audit map/district graph controls for `aria-describedby` / richer labels.
- Add compact keyboard navigation tests for route links and main landmarks.
