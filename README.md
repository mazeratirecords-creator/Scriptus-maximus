# Scriptus Maximus v7.0

Screenplay, storyboard & script — avoid drift. Canon-control, drift-detection, and AI-assisted project building.

## Monorepo structure

- **apps/web** — Next.js App Router UI (dashboard, shell, tabs, modals). Connects to API via `NEXT_PUBLIC_API_URL`.
- **apps/api** — NestJS API with Prisma (projects, characters, scenes, drift rules, revision proposals, AI, assets, system). Uses `DATABASE_URL` and optional `OPENAI_API_KEY`.
- **apps/desktop** — Electron wrapper (optional)
- **packages/core** — Shared types and drift contracts
- **packages/database** — Legacy Prisma schema; API uses **apps/api/prisma** for its DB.

## Quick start

```bash
# From repo root
npm install
npm run build --workspace=@canon-lock/core

# API: Prisma and DB
cp apps/api/.env.example apps/api/.env
# Edit apps/api/.env: set DATABASE_URL (and OPENAI_API_KEY for AI/image features)
cd apps/api && npx prisma generate && npx prisma db push
npm run db:seed   # optional: seed sample project "Neon Covenant"

# Run API (port 3001)
npm run dev:api

# Web (from root or apps/web)
# Set NEXT_PUBLIC_API_URL=http://localhost:3001 in apps/web/.env.local (or use default)
npm run dev:web
# Open http://localhost:3000 → "Open Dashboard"
```

### Type checking

For the web app, you can run a dedicated typecheck pass:

```bash
npm run typecheck --workspace=apps/web
# or, from the repo root
npm run typecheck
```

## Local URLs

| App  | URL |
|------|-----|
| **Web** | http://localhost:3000 |
| **API** | http://localhost:3001/api |

The web app calls the API at `NEXT_PUBLIC_API_URL` (default `http://localhost:3001`); `apiFetch()` adds the `/api` prefix to all requests.

## Environment

- **Web**  
  - `NEXT_PUBLIC_API_URL` — default `http://localhost:3001`. Omit for same-origin or override for production.
- **API**  
  - `PORT` — default 3001  
  - `DATABASE_URL` — PostgreSQL connection string (required for CRUD), e.g. `postgresql://user:pass@localhost:5432/scriptus_maximus`  
  - `DIRECT_URL` — optional direct connection string for migrations (Prisma)  
  - `OPENAI_API_KEY` — optional; required for AI suggestion/dialogue and image generation. No client-side key in production.  
  - `OPENAI_MODEL` — optional, defaults to `gpt-4.1-mini`  
  - `OPENAI_IMAGE_MODEL` — optional, defaults to `gpt-image-1`

## Phase 2 features

- **Connect web to API** — `apiFetch()` and `NEXT_PUBLIC_API_URL`; `useProjects()`, `useProject()`, and mutation hooks for projects, characters, scenes, revision proposals, drift rules.
- **Prisma in API** — Schema in `apps/api/prisma/schema.prisma`; full CRUD for projects, characters, scenes; drift rules and revision proposals with apply flow.
- **Server-side OpenAI** — `POST /ai/suggestion`, `POST /ai/dialogue` (server-held API key); `POST /assets/generate` for image generation.
- **Character Profile** — When a character is selected in the sidebar, the Workspace shows the Master Character Profile panel with save wired to the API.
- **Drift engine** — `DriftService` loads project drift rules from the DB; runs omission, compression, and rule-based checks (character motivation, scene location, storyline origin); revision proposals run a drift scan and create drift alerts; apply updates the target entity.

## API routes (summary)

- `GET/POST /projects`, `GET/PATCH/DELETE /projects/:id`
- `GET /projects/:id/export` — download a versioned export payload
- `POST /projects/import` — import a versioned export payload (creates a new project)
- `GET/POST /characters` (list by `?projectId=`), `GET/PATCH/DELETE /characters/:id`
- `GET/POST /scenes` (list by `?projectId=`), `GET/PATCH/DELETE /scenes/:id`
- `GET/POST /drift-rules` (list by `?projectId=`), `PATCH/DELETE /drift-rules/:id`
- `POST /drift/scan` — body: projectId, targetType, targetId, currentValue, proposedValue, strictness
- `GET/POST /revision-proposals` (list by `?projectId=`), `PATCH /revision-proposals/:id/status`
- `POST /ai/suggestion`, `POST /ai/dialogue`, `GET /ai/status`
- `POST /assets/generate`
- `GET /system/check`, `GET /system/health`

## Project export / import

### Export payload shape

`GET /api/projects/:id/export` returns:

```json
{
  "version": 1,
  "exportedAt": "2026-03-18T12:34:56.789Z",
  "project": {
    "...": "full project include graph"
  }
}
```

### Import support and limitations

- The web UI supports **paste JSON** and **file upload** for `.scriptus-project.json`.
- `POST /api/projects/import` currently **creates a new project from top-level project fields only**.
  - It does **not** import related entities yet (characters, scenes, locations, tones, script fragments, drift rules, etc.).
  - The API response includes `importedChildren: false` and a message explaining this.

### Verification

From the repo root:

```bash
npm run typecheck
npm run lint
npm run build
```

## Next steps

- Locations, relationships, tones, script fragments CRUD.
- Auth and roles; admin-only API key override.
- Job queue for async AI/image jobs and drift scans.
- Asset storage (e.g. S3) and linking to characters/locations.
- Electron .clproject folder import/export.
