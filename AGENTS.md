# AGENTS.md

## Cursor Cloud specific instructions

This is a **Node.js/Express** dark-fantasy manga platform ("Root Law Archives"). Single service, no external dependencies (no database, no Docker).

### Running the app

```bash
npm run dev        # development mode on port 3000
npm start          # production mode (set ROOT_TOKEN env var)
```

### Key caveats

- **No hot reload**: The dev server (`node src/server.js`) does not auto-restart on file changes. After editing server-side code, you must manually restart the process.
- **Root Panel auth**: The default root token is `root-ward` (used when `ROOT_TOKEN` env var is not set). Pass it via `x-root-token` header or `?token=root-ward` query param.
- **Mutable state**: Root Panel mutations write to `data/overrides.json`. Reset it to `{}` to clear all fate edits, death locks, apostle spawns, and timeline edits.
- **No linter or test framework configured**: The project has no ESLint config or test runner. Lint/test commands are not available in `package.json`.
- **Routes**: `/brand` (chapters), `/abyss` (lore), `/causality` (timeline), `/root` (admin panel). API endpoints under `/api/`.
