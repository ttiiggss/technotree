# Signal Ancestry

Signal Ancestry is a React and TypeScript editorial archive that maps lineages across Detroit techno, Chicago house, acid, trance, machines, and related scenes.

## Stack

- Vite
- React 19
- TypeScript
- Vitest
- Playwright
- Oxlint
- Pixi.js

## Sections

- Global atlas
- Machine archive
- TB-303 guided journey
- Detroit field edition
- Chicago field edition
- Trance field edition
- Methodology

## Routes

- `/`
- `/signal/:id`
- `/machines`
- `/machines/:id`
- `/journey/tb303`
- `/detroit`
- `/:kind/:id` for Detroit dossier links such as `/artist/atkins`
- `/chicago`
- `/chicago/signal/:id`
- `/trance`
- `/trance/signal/:id`
- `/methodology`

## Development

PowerShell execution policy blocks `npm.ps1` in this environment, so use `npm.cmd`.

```powershell
& npm.cmd install
& npm.cmd run dev -- --host 127.0.0.1
```

Default local URL:

```text
http://127.0.0.1:5173/
```

## Scripts

- `npm.cmd run dev`
- `npm.cmd run build`
- `npm.cmd run check`
- `npm.cmd run test`
- `npm.cmd run test:e2e`
- `npm.cmd run verify`
- `npm.cmd run preview`

## Verification

Current verification coverage includes:

- TypeScript build checks
- Oxlint
- Vitest unit tests for routing, archive lineage, citations, and global data
- Playwright coverage for navigation, deep links, archive discovery, and mobile lockout behavior

Run the full local verification pass with:

```powershell
& npm.cmd run verify
& npm.cmd run test:e2e
```

## Notes

- Phone layouts are intentionally locked out and replaced with an `ERROR 69` screen.
- `dist/` contains build output and should be treated as generated artifacts.
- Some feature files are still compact and would benefit from a dedicated readability refactor.
