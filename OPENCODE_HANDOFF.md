# Signal Ancestry Handoff

## Copy This Prompt

```text
Resume work on the Signal Ancestry project in this workspace. Read OPENCODE_HANDOFF.md and README.md first, then inspect git status if available. Do not rewrite or remove existing work without understanding it.

This is a desktop-first React 19 + TypeScript + Vite editorial archive for techno, house, acid, trance, machines, and cities. Phones intentionally show an "ERROR 69 - YOU ARE A NOOB" lockout below 768px; do not restore mobile application layouts unless explicitly asked.

Current sections/routes:
- / global genealogy
- /cities and /cities/:id city archive
- /machines and /machines/:id machine archive
- /journey/tb303 original Web Audio TB-303 journey
- /detroit interactive PixiJS genealogy
- /chicago and /trance editorial editions with lineage atlases
- /methodology

Important implementation rules:
- Preserve source-aware history. Documented connections and editorial interpretations must remain distinct.
- New historical claims need claim-level citations with author, publisher, URL, access date, and a note.
- Use npm.cmd in PowerShell, not npm, because npm.ps1 may be blocked by execution policy.
- Verify with npm.cmd run check, npm.cmd run test, npm.cmd run build, and npm.cmd run test:e2e.
- Playwright intentionally builds a fresh production preview, so do not reuse a stale Vite dev server for test conclusions.
- PixiJS is intentionally lazy-loaded only for /detroit. Preserve route-level code splitting.

Current state:
- 12 city dossiers: Ibiza, London, Melbourne, Detroit, Chicago, Berlin, Frankfurt, Sheffield, Brussels, Manchester, Rotterdam, Tokyo.
- 8 machine dossiers and a TB-303 guided journey.
- 14 Vitest tests, 11 desktop Playwright tests, and 7 mobile lockout tests were passing at the last verification.
- Initial JS is approximately 214 KB uncompressed / 68 KB gzip; PixiJS is isolated to Detroit chunks.
- The workspace is not currently a Git repository. GitHub CLI was unavailable on this machine, so no remote repository was created.

Recommended next work:
1. Expand the city archive with source-specific records, especially Melbourne, Ibiza, London, and regional scenes.
2. Add more artists and foundational electronic/electroacoustic instruments in curated, cited batches.
3. Add city-to-artist, city-to-venue, city-to-label, and city-to-machine links to the global atlas.
4. Improve claim-level citations from broad contextual references to specific page/chapter/quote locators.
5. Add TR-808 and TR-909 original-synthesis laboratories.
```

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
