# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **AI**: OpenAI via Replit AI Integrations (gpt-5.2 with vision)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── ad-analyzer/        # SmokeScreen React+Vite web app
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## Application: SmokeScreen (Ad Analyzer)

**SmokeScreen** is a mobile-first web app that lets users upload screenshots of ads (from Google, YouTube, Facebook, Instagram, TikTok, etc.) and get AI-powered marketing intelligence breakdowns.

### Features
- Upload ad screenshot via drag-and-drop or file picker
- Select the platform where the ad was seen
- AI analysis returns:
  - Target audience profile
  - Advertising goal
  - Why the ad was shown to the viewer
  - Marketing strategy + specific tactics
  - Estimated campaign ad spend
  - Honesty rating (1-10)
  - Overall quality rating (1-10)
  - Tools & platforms to find more info about the ad
  - Summary

### Frontend: `artifacts/ad-analyzer`
- React + Vite, mobile-first design
- Framer Motion animations
- `react-dropzone` for file upload
- Uses direct `fetch` with `FormData` for multipart upload (NOT generated hooks)
- Type definitions in `src/types/ad.ts`
- SmokeScreen logo: `src/components/SmokeScreenLogo.tsx`
- Score display: `src/components/ScoreRing.tsx`

### Backend: `artifacts/api-server/src/routes/ads.ts`
- `POST /api/ads/analyze` — accepts multipart form (image + platform)
- Uses multer for file handling (memory storage)
- Calls OpenAI gpt-5.2 with vision to analyze the ad image
- Returns structured `AdAnalysis` JSON

### AI Integration
- Uses Replit AI Integrations (no API key needed from user)
- Env vars: `AI_INTEGRATIONS_OPENAI_BASE_URL`, `AI_INTEGRATIONS_OPENAI_API_KEY`
- Model: `gpt-5.2` with image vision input (base64 encoded)

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/ad-analyzer` (`@workspace/ad-analyzer`)

React + Vite SmokeScreen web app. Mobile-first UI for ad analysis.

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers
- `src/routes/ads.ts` — ad analysis endpoint (multer + OpenAI vision)
- Depends on: `@workspace/db`, `@workspace/api-zod`, `multer`, `openai`

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

### `lib/api-spec` (`@workspace/api-spec`)

OpenAPI 3.1 spec (`openapi.yaml`) and Orval config. Defines `/api/ads/analyze` endpoint.

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks from the OpenAPI spec.

### `scripts` (`@workspace/scripts`)

Utility scripts package.
