# Signal Ancestry Handoff

## Copy This Prompt

```text
Resume work on the Signal Ancestry project in this workspace. Read OPENCODE_HANDOFF.md, CURRENT_WORK.md, and README.md first, then inspect git status. Do not rewrite or remove existing work without understanding it.

This is a desktop-first React 19 + TypeScript + Vite editorial archive for techno, house, acid, trance, machines, and cities. Phones intentionally show an "ERROR 69 - YOU ARE A NOOB" lockout below 768px; do not restore mobile application layouts unless explicitly asked.

Preserve source-aware history. Documented connections and editorial interpretations must remain distinct. New historical claims need claim-level citations with author, publisher, URL, access date, locator, and note.

Use npm.cmd in PowerShell, not npm, because npm.ps1 may be blocked by execution policy. Verify with npm.cmd run check, npm.cmd run test, npm.cmd run build, and npm.cmd run test:e2e. Playwright builds a fresh production preview, so do not reuse a stale Vite dev server for test conclusions. PixiJS is intentionally lazy-loaded only for /detroit; preserve route-level code splitting.
```

## Project Routes

- `/` global genealogy
- `/cities` and `/cities/:id` city archive
- `/machines` and `/machines/:id` machine archive
- `/journey/tb303` original Web Audio TB-303 journey
- `/detroit` interactive PixiJS genealogy
- `/chicago` and `/trance` editorial editions with lineage atlases
- `/methodology`

## Current State

- This workspace is a Git repository. The current branch has a substantial
  uncommitted batch across archive data, navigation, machine labs,
  accessibility, tests, and dependencies.
- `CURRENT_WORK.md` is the detailed record of that batch. Its implementation
  is complete enough for verification but must be treated as unverified.
- The archive contains 12 city dossiers, 8 machine dossiers, the TB-303
  journey, Detroit, Chicago, and trance editions, and the global atlas.
- The current batch adds documented Melbourne/Naarm nodes and relationships to
  the global atlas; it does not yet provide a complete city-to-entity network.
- The new accessibility coverage uses `@axe-core/playwright` and targets
  desktop routes. The intentional mobile lockout remains unchanged.
- The previous handoff's passing-test counts and bundle-size figures are stale;
  obtain fresh results before reporting them.

## Immediate Next Steps

1. Inspect `git status` and `git diff`, including `CURRENT_WORK.md`.
2. Run the full verification sequence below.
3. Resolve failures without weakening citation validation, accessibility rules,
   or Back/Forward restoration coverage.
4. Review source URLs, access dates, locators, and claim wording before
   publishing historical content.
5. Commit only after verification passes and the diff is reviewed.

## Recommended Follow-Up Work

1. Complete source-specific city records, beginning with London and other
   regional scenes not yet using claim-level entity citations.
2. Add cited city-to-artist, city-to-venue, city-to-label, and city-to-machine
   links to the global atlas in curated batches.
3. Add more artists and foundational electronic/electroacoustic instruments
   with cited relationships.
4. Expand original-synthesis lab test coverage for the TR-808 and TR-909.

## Local Setup

```powershell
npm.cmd install
npm.cmd run dev -- --host 127.0.0.1
```

For a clean production preview:

```powershell
npm.cmd run build
npm.cmd run preview -- --host 127.0.0.1 --port 4175
```

## Verification

```powershell
npm.cmd run check
npm.cmd run test
npm.cmd run build
npm.cmd run test:e2e
```
