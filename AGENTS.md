# AGENTS.md

Single-page Next.js 16 / React 19 portfolio rendered from CV JSON. No test suite or CI workflows exist; verify changes with `npm run lint`, `npx tsc --noEmit`, and `npm run build`.

## Commands
- `npm run dev` / `npm run build` / `npm run start` — Next dev, production build, production serve.
- `npm run lint` / `npm run lint:fix` — ESLint (v10) uses `eslint-plugin-prettier/recommended`, so formatting violations fail lint. There is no standalone Prettier script. `.npmrc` sets `legacy-peer-deps=true` (eslint-config-next's plugins declare `eslint <= 9` peers) and `allow-scripts=esbuild,protobufjs`.
- `npm run cv:sync` — regenerates `src/data/cv.json` from `public/Mohamed_Khaled_CV.pdf`. Requires `GEMINI_API_KEY` in gitignored `.env.local` (`node --env-file=.env.local --import tsx scripts/sync-cv.ts`); extracts PDF text with `unpdf`, calls Gemini with `z.toJSONSchema(cvSchema)` as the response schema, validates, and writes Prettier-formatted JSON. Overwrites `cv.json`.
- Docker: `npm run docker:build` (`docker build -t mk-portfolio .`), `npm run docker:watch` (`docker compose up --watch`) — single-stage Node 24 dev image with Compose Watch file sync; plain Windows bind mounts do not deliver inotify events to Turbopack. Full guide and production override in `DOCKER.md`.

## Data and entrypoints
- `src/data/cv.schema.ts` (Zod) is the schema of record; `src/types/cv.ts` infers `Cv` from it. `app/page.tsx` calls `cvSchema.parse(cvJson)` at module load and `app/layout.tsx` builds metadata from the same `cv.json`, so malformed CV data breaks the build. Edit CV content in `src/data/cv.json` (or via `cv:sync`), not in JSX.
- `app/page.tsx` is the only route and renders all sections; `src/components/motion/*` (GSAP + ScrollTrigger, `'use client'`) and `src/components/ui/*` are leaf components.
- `@/*` in `tsconfig.json` maps to the repo root, so imports use `@/src/...`.

## Styling and formatting quirks
- Tailwind v4 is compiled by `@tailwindcss/turbopack` through the `*.css` loader rule in `next.config.ts`; keep that rule when changing CSS config. `next.config.ts` also enables `cacheComponents` and `partialPrefetching`: raw `new Date()` during prerender fails the build, so wrap time reads in a `'use cache'` function (see `getCurrentYear` in `app/page.tsx`).
- Styles are plain CSS files under `src/styles/` (not CSS modules), imported directly by the page/component that uses them. Non-global files start with `@reference "../globals.css"` or `@reference "../../globals.css"` so `@apply` works inside `@layer components`.
- `.prettierrc`: 4-space indent, no semicolons, single quotes (including JSX), `trailingComma: "es5"`.
