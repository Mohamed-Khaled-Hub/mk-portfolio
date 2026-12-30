# Docker guide

The `Dockerfile` is a single-stage Node 24 image (Next.js 16 requires Node >= 20.9.0) running `npm run dev`. `compose.yaml` uses Compose Watch to sync edited files into the Linux container, where Turbopack's native file watcher picks them up reliably (a plain Windows bind mount does not deliver inotify events to the container).

## Prerequisites
- Docker Desktop (Windows/macOS) or Docker Engine + Compose v2.22+ (Linux) running.

## Build
From the repository root:

```powershell
npm run docker:build
```

Equivalent to `docker build -t mk-portfolio .`. `.dockerignore` excludes `node_modules`, `.next`, `.git`, and `.env*`, so local dependencies and secrets are not copied into the image. `.npmrc` is included so `npm ci` inside the image uses the same dependency settings as locally.

## Run with watching
```powershell
npm run docker:watch
```

Equivalent to `docker compose up --watch`. Open http://localhost:3000; edits to `app/`, `src/`, `public/`, etc. sync into the container and trigger Fast Refresh automatically. `node_modules` and `.next` are excluded from sync so the container keeps its Linux-native dependencies. Press `Ctrl+C` to stop.

If you change `package.json`, `package-lock.json`, or `Dockerfile`, rebuild first with `npm run docker:build` and recreate:

```powershell
docker compose down
npm run docker:watch
```

Useful commands:

```powershell
docker compose logs -f        # follow dev server logs
docker compose down           # stop and remove the container
```

## Run a production build (no watching)
Override the command to build and serve once:

```powershell
docker run -d --name mk-portfolio-prod -p 3000:3000 `
  mk-portfolio sh -c "npm run build && npm run start"
```

Recreate the container after code changes in this mode.

## Notes
- No environment variables are needed to serve the site. `GEMINI_API_KEY` is only needed for `npm run cv:sync` locally (which regenerates `src/data/cv.json` from the CV PDF); sync manually on the host and the updated CV syncs into the container.
- The copyright year uses a `'use cache'` function with `cacheLife('days')` for cached renders.
- `.npmrc` sets `legacy-peer-deps=true` because `eslint-config-next@16.5.3`'s plugins still declare `eslint <= 9` peers while the project uses ESLint 10, and `allow-scripts=esbuild,protobufjs` to approve the two dependencies' postinstall scripts.
