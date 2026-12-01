# Biomed Maintenance Tracker

An early-stage, AI-assisted open-source prototype initiated by Amro Abdelgadir, a biomedical engineering graduate. It helps learners keep an equipment register and identify user-entered maintenance dates that are overdue or due within 30 days.

## Run

Open `index.html` in a modern browser. No installation, dependencies, account, or network access is required. Browser storage behavior for local files varies; use a static server if needed (for example `python -m http.server 8000` in this directory), then visit http://localhost:8000.

## Features

- Add equipment with a unique asset ID, name, location, due date and operating status.
- Search by ID, equipment name or location.
- View overdue, due-soon, scheduled and out-of-service assets.
- Save records locally and export CSV, including spreadsheet formula protection.
- Load clearly fictional demonstration assets and remove records with confirmation.

## Tests

With Node.js installed, run `node --test core.test.js`. Tests cover date boundaries, invalid input and CSV escaping.

## Scope and data

This is a learning prototype, not a validated clinical maintenance system. It does not set maintenance intervals, certify safety, or replace manufacturer service instructions. Enter only fictional data during evaluation. There is no server, telemetry, synchronization, encryption, access control or audit log. Anyone using the same browser profile may access stored records. Exported CSV is a backup for viewing; CSV import is not implemented. Storage is browser-specific and may be lost when browser data is cleared.

## Project status and contributions

New project with no claimed users, downloads, external contributors or deployments. AI assisted the initial implementation; the maintainer should review changes before real use. Contributions are welcome: open an issue with reproduction steps and browser details, then submit a focused pull request. Use fictional examples only.

Planned work: record editing, tested import/export round trips, accessible Arabic interface, maintenance history, and automated browser tests. No roadmap item is implemented unless documented above.

## License

MIT. See LICENSE.
