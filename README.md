# Stride

Stride is a project and task planner designed to make it easier to see what matters and keep moving. It runs entirely in your browser and works on desktop and mobile screens.

[Open the live app](https://sleeksss.github.io/stride-planner/)

## Features

- Create, edit, and delete projects and tasks, with notes, due dates, and priority levels.
- Organize work on a three-column Kanban board; drag cards or use the accessible status menu. Switch to a list view and sort tasks by due date, priority, or name.
- Add searchable tags and interactive checklists to break tasks into smaller steps.
- Filter by project and priority, search task names, notes, tags, and checklist steps, and see progress and overdue counts.
- Save automatically in browser storage; export and import JSON backups.
- Start with example projects and customize them or delete them.

## Get started

This static app has no runtime dependencies. Serve the project folder over HTTP:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Node.js 18 or later is required for tests:

```sh
node --test
```

## Data and privacy

Projects and tasks live in local browser storage, on the current browser and device. They do not sync across devices, and clearing browser storage removes them. Export backups regularly. Import validates a backup and replaces the current workspace after confirmation. Do not treat this as a secure place for sensitive information: anyone with access to the browser profile can access its data.

The app uses Google Fonts when available; if unavailable, it falls back to system fonts. No account, analytics, payment processing, or application backend is included.

## Architecture

- `model.js` holds validation, filtering, overdue logic, and summaries, with tests in `model.test.js`.
- `app.js` manages UI, storage, and backup handling.
- `index.html` and `styles.css` provide the responsive interface.

Future product directions could include an authenticated API, syncing, collaboration, notifications, and optional paid plans. These features are not yet implemented.

## Rights

All rights reserved. No license to copy, modify, or redistribute this code is granted at this time. The owner may choose a license later.
