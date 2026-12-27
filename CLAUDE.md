# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What RestBee is

RestBee is an offline-only, Git-friendly desktop API client (an Electron + React app) plus a CLI. Collections are stored as plain files on disk using RestBee's own markup language, **Bru** (`.bru` files) — there is no cloud sync. The same collection-processing core runs in three hosts: the Electron desktop app, the `bru` CLI, and (partially) the browser build.

## Repository layout

npm **workspaces** monorepo. Two app hosts consume many shared libraries:

- `packages/bruno-app` — React renderer (the UI). Redux for state, styled-components + Tailwind for styling, CodeMirror editors. Built/served with **rsbuild** (not webpack/vite), despite Storybook using webpack5.
- `packages/bruno-electron` — Electron main process. Owns the filesystem, network, git, sqlite, and all privileged work. `src/index.js` is the entry; `src/preload.js` is the context bridge.
- `packages/bruno-cli` — the `bru` command that runs collections headless (CI/CD). Reuses the same request/runtime code paths as electron.

Shared libraries (each is an independent workspace, many are separately published to npm under `@usebruno/*`):

- `bruno-lang` — parser/serializer for `.bru` files (the Bru language).
- `bruno-schema` — Yup schemas defining the shape of collections, requests, environments.
- `bruno-schema-types` — TypeScript types for the schema.
- `bruno-filestore` — format-agnostic read/write layer for requests/collections/folders/environments (currently `.bru`, with yaml migration paths).
- `bruno-js` — the script/test/vars/assert **sandbox runtimes** executed around a request.
- `bruno-query` — deep-navigation query helper (e.g. `get(data, '..items.amount')`) used in scripting/response queries.
- `bruno-converters` — import from Postman/Insomnia/OpenAPI etc. into a RestBee collection.
- `bruno-requests`, `bruno-common` — shared request helpers and utilities used across app/electron/cli.
- `bruno-sqlite` — SQLite data layer (cookies, history, etc). Migrations authored as `.ts`, statements as `.sql`; `@usebruno/sqlite/node` runs in main, `@usebruno/sqlite/web` exposes React Query hooks over IPC.
- `bruno-toml`, `bruno-graphql-docs` — TOML support and GraphQL docs generation.
- `bruno-tests` — shared test collections/fixtures.

## Architecture: how a request flows

1. The renderer (`bruno-app`) never touches the filesystem or network directly. It calls the main process through the preload bridge; IPC handlers live in `packages/bruno-electron/src/ipc/*` (e.g. `collection.js`, `network/`, `git.js`, `sqlite.js`).
2. Collections are loaded by the **MountManager** (`ipc/mount.js` → `services/mount`). Mounting a collection watches the folder (chokidar) and streams tree/config updates back to the renderer via `main:*` channels; the renderer requests actions via `renderer:*` channels.
3. Files on disk are parsed/serialized through `bruno-filestore` → `bruno-lang`, and validated against `bruno-schema`.
4. Sending a request goes through `ipc/network/` — `prepare-request.js` builds the axios request, `interpolate-vars.js` / `interpolate-string.js` resolve `{{variables}}`, and `bruno-js` runs pre-request scripts, post-response scripts, tests, and assertions in a sandbox. gRPC, WebSocket, and GraphQL each have dedicated prepare/handler files here.
5. Renderer state lives in `packages/bruno-app/src/providers/ReduxStore/slices/*` (collections, tabs, global-environments, etc). The `collections` slice is the heart of the UI state.

The CLI (`bruno-cli`) reuses the filestore + `bruno-js` runtimes to execute the same requests without Electron.

## Common commands

Requires **Node 22.x** (see `.nvmrc` → `nvm use`). Install with legacy peer deps:

```bash
npm i --legacy-peer-deps
```

Build the shared packages and bundle the JS sandbox before running the app (needed after a fresh install or when a shared package changes):

```bash
npm run setup            # builds shared packages + bundles bruno-js sandbox libs
```

Run the desktop app in development:

```bash
npm run dev              # runs the rsbuild dev server (localhost:3000) AND electron together
# or, in two terminals:
npm run dev:web          # rsbuild dev server only
npm run dev:electron     # electron only (expects the web server up)
```

`npm run watch` (`dev-hot-reload.js`) rebuilds shared packages on change during development.

### Tests

Unit tests are Jest, per workspace:

```bash
npm test --workspaces --if-present                       # everything
npm run test --workspace=packages/bruno-lang             # one package
# single file / single test — pass through to jest after --:
npm run test --workspace=packages/bruno-app -- path/to/file.spec.js
npm run test --workspace=packages/bruno-app -- -t "describe or it name"
```

E2E is **Playwright against the Electron app**; specs live in the repo-root `tests/**` (`*.spec.{ts,js}`), not inside packages:

```bash
npm run test:e2e             # default + system-pac projects
npm run test:e2e:sanity      # @sanity-tagged subset
```

See `docs/playwright-testing-guide.md`; centralize locators/actions in `tests/utils/page/*` (never inline raw selectors in a spec).

### Lint

```bash
npm run lint         # eslint (flat config in eslint.config.js)
npm run lint:fix
```

## Code style (see CODING_STANDARDS.md for the full list)

- 2-space indent, single quotes (double quotes for JSX attributes), always semicolons, **no trailing commas**, always parens around arrow params, no space between function name and `(`.
- Keep diffs minimal — no incidental whitespace churn.
- **React**: prefer custom hooks for business logic/data-fetching/side-effects; **avoid `useEffect`** unless truly necessary (prefer derived state and event handlers). Import hooks directly (`import { useState } from 'react'`), never `React.useState`. Add `data-testid` to testable elements.
- **Styling**: colors come from the styled-components theme prop (not CSS variables, not Tailwind); Tailwind classes are for **layout only** and must not define colors.
- Avoid `?.` optional chaining where it hides a genuine null case — only use it when the null is handled right there (fallback/guard/early return); otherwise fix or narrow the type.
- Add/update tests for meaningful changes; favor behavior-driven tests over implementation detail and over coverage numbers.

## Notes

- This checkout uses `origin` = your fork and `upstream` = `usebruno/bruno`. Follow the branch convention `feature/<name>` or `bugfix/<name>` for PRs; keep PRs small and focused.
- If `npm install` throws `Unsupported platform`, delete all nested `node_modules` and `package-lock.json` files and reinstall (see contributing.md → Troubleshooting).
