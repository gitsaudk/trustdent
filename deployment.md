# Deployment

The backend and frontend share the repository root as an npm workspaces monorepo. `render.yaml` defines both Render services, so a Blueprint sync creates them from Git.

## API (Render web service)

```text
Build: npm install && npm run build --workspace @dentalbro/shared && npm run build --workspace @dentalbro/server
Start: npm run start --workspace @dentalbro/server
Health check: /api/health
```

Set `MONGO_URI` and `CLIENT_URL` in the Render dashboard. Render supplies `PORT`. `CLIENT_URL` accepts a comma-separated list of allowed frontend origins. The API does not require authentication secrets.

## Client (Render static site)

```text
Build: npm install && npm run build --workspace @dentalbro/shared && npm run build --workspace @dentalbro/client
Publish: apps/client/dist
Rewrite: /* -> /index.html
```

Set `VITE_API_URL` to the deployed API base URL ending in `/api`, for example `https://dentalbro-api.onrender.com/api`. The value is baked in at build time, so redeploy the static site after changing it.

`apps/client/public/_redirects` also provides the SPA fallback for other static hosts. Vite copies it into `dist`.

## Continuous deployment from Git

`render.yaml` sets `autoDeployTrigger: checksPass` on both services, so Render deploys a branch commit only after its GitHub checks pass.

`.github/workflows/ci.yml` runs `npm ci` and `npm run build` on every push to `main` and every pull request. That build typechecks the client and compiles the shared package and server. Configure the repo's default branch as `main` for the push trigger to match.

MongoDB must be reachable from the API host, and `CLIENT_URL` must match the deployed frontend origin.
