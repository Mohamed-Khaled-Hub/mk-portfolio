# AGENTS.md

Single-page Next.js 16 / React 19 portfolio rendered from CV JSON. No test suite or CI workflows exist; verify changes with `npm run lint`, `npx tsc --noEmit`, and `npm run build`.

## Commands
- `npm run dev` / `npm run build` / `npm run start` — Next dev, production build, production serve.
- `npm run lint` / `npm run lint:fix` — ESLint (v10) uses `eslint-plugin-prettier/recommended`, so formatting violations fail lint. There is no standalone Prettier script. `.npmrc` sets `legacy-peer-deps=true` (eslint-config-next's plugins declare `eslint <= 9` peers) and `allow-scripts=esbuild,protobufjs`.
- `npm run cv:sync` — regenerates `src/data/cv.json` from `public/Mohamed_Khaled_CV.pdf`. Requires `GEMINI_API_KEY` in gitignored `.env.local` (`node --env-file=.env.local --import tsx scripts/sync-cv.ts`); extracts PDF text with `unpdf`, calls Gemini with `z.toJSONSchema(cvSchema)` as the response schema, validates, and writes Prettier-formatted JSON. Overwrites `cv.json`.
- Docker: `npm run docker:build` (`docker build -t mk-portfolio .`), `npm run docker:watch` (`docker compose up --watch`) — single-stage Node 24 dev image with Compose Watch file sync; plain Windows bind mounts do not deliver inotify events to Turbopack. Full guide and production override in `DOCKER.md`.

## Data and entrypoints
- `src/data/cv.schema.ts` (Zod) is the schema of record; `src/types/cv.ts` infers `Cv` from it. `src/lib/homePageCv.ts` parses `src/data/cv.json` with `cvSchema` into `homePageCv`, so malformed CV data breaks the build. `app/layout.tsx` also reads `cv.json` directly for metadata. Edit CV content in `src/data/cv.json` (or via `cv:sync`), not in JSX.
- `app/page.tsx` is the only route and renders the hero plus all CV sections; `src/components/motion/*` (GSAP + ScrollTrigger, `'use client'`) and `src/components/ui/*` are leaf components.
- `src/lib/homePageSections.ts` defines the `HomePageSection[]` nav list (`src/types/navigation.ts`); `src/components/ui/SectionNav.tsx` renders desktop links and a custom dropdown on small screens, tracking the active section from scroll position with a temporary lock during programmatic navigation.
- Shared component prop types live in `src/types/props.ts`; icon maps and other helpers live in `src/lib/`.
- `@/*` in `tsconfig.json` maps to the repo root, so imports use `@/src/...`.

## Fonts
- `src/fonts/index.ts` configures two `next/font/google` fonts: `contentFont` (`DM_Sans`, `--font-dm-sans`) for content and `nameFont` (`Space_Grotesk`, `--font-space-grotesk`) for the hero name.
- `app/layout.tsx` applies both font variables to `<html>` and `font-content` to `<body>`; the hero name in `app/page.tsx` adds `font-name`.
- `src/styles/globals.css` maps `@theme inline` aliases (`--font-sans`, `--font-content`, `--font-name`) to the Next font variables. Keep the alias names distinct from the `next/font` variable names, or the custom properties become self-referential and the fonts stop applying.

## Styling and formatting quirks
- Tailwind v4 is compiled by `@tailwindcss/turbopack` through the `*.css` loader rule in `next.config.ts`; keep that rule when changing CSS config. `next.config.ts` also enables `cacheComponents` and `partialPrefetching`: raw `new Date()` during prerender fails the build, so wrap time reads in a `'use cache'` function (see `getHomePageCurrentYear` in `src/lib/getHomePageCurrentYear.ts`, which uses `cacheLife('days')`).
- Styles are plain CSS files under `src/styles/` (not CSS modules), imported directly by the page/component that uses them. Non-global files start with `@reference "../globals.css"` (for `src/styles/app/`) or `@reference "../../globals.css"` (for `src/styles/components/**`) so `@apply` works inside `@layer components`.
- `src/components/motion/SplitText.tsx` wraps each word in a `nowrap` `.split-word` span and animates individual letters with GSAP; use ordinary collapsible spaces between words so wrapped lines stay flush left.
- `.prettierrc`: 4-space indent, no semicolons, single quotes (including JSX), `trailingComma: "es5"`.
