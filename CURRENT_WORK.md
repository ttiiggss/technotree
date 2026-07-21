# Current Work

## Status

This document records the uncommitted implementation batch present in the
workspace on 2026-07-21. The changes described below have not yet been verified
in this workspace. Run the verification commands in `OPENCODE_HANDOFF.md`
before treating this batch as complete.

## Implemented Work

### Source-Aware City Research

- Added citation sources and claim-level locators for focused city research.
- Reworked the Melbourne, Ibiza, and Tokyo dossiers to display only documented
  entity claims and attach citations to every visible claim in those records.
- Added validation for duplicate or incomplete citation metadata, invalid
  source URLs and access dates, unknown citation references, and uncited
  claims in dossiers that require claim-level sourcing.
- Updated citation rendering to display each claim locator.
- Added unit and end-to-end coverage for citation validation and the focused
  city dossiers.

### Global Atlas

- Added a documented Melbourne/Naarm lane with Melbourne, Butter Sessions, and
  Sleep D nodes and documented relationships.
- Added accessible atlas search text, filter grouping, visible-result status,
  selection state, and a live dossier update.

### Route State

- Centralized selection navigation through the application router instead of
  writing history directly from individual editions.
- Restored selected dossier state after browser Back and Forward navigation in
  global, city, machine, Detroit, Chicago, and trance sections.
- Added route parsing for Chicago and trance signal deep links.
- Added Playwright coverage for state restoration across these sections.

### Machine Studies

- Reworked the TR-808 and TR-909 labs as original parameter-driven synthesis
  studies with no Roland samples or circuit emulation.
- Added dedicated voice controls and patterns for both studies, a look-ahead
  audio scheduler, and output limiting/fade-out behavior.
- Added accessible control values, playback state, and lab descriptions.

### Accessibility

- Added `@axe-core/playwright` and a desktop axe suite for critical routes.
- Added keyboard interaction coverage for global atlas filters, the Detroit
  archive index, and machine lab controls.
- Improved control labels, pressed states, region descriptions, live status,
  focus styling, map alternatives, and contrast tokens.

## Pending Verification

Run the following commands before committing this batch:

```powershell
& npm.cmd run check
& npm.cmd run test
& npm.cmd run build
& npm.cmd run test:e2e
```

Review the Playwright results, especially the new axe suite and browser
Back/Forward tests. Also review the city sources and locators before publishing
historical claims.

## Follow-Up Candidates

- Complete source-specific city records for London and other regional scenes.
- Add cited city-to-artist, city-to-venue, city-to-label, and city-to-machine
  relationships to the global atlas in curated batches.
- Add original TR-808/TR-909 audio regression or interaction coverage beyond
  the current control and playback tests.
