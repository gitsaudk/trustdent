# Deployment

The backend and frontend share the repository root as an npm workspaces monorepo. `render.yaml` defines both Render services using the names already running in the dashboard (`trustdent` for the API, `trustdent-1` for the static site), so a Blueprint sync adopts those services instead of creating new ones.

## Blueprint sync

In the Render dashboard choose **New + → Blueprint**, select this repository, and confirm the sync. Render matches resources by `name`; because `render.yaml` uses `trustdent` and `trustdent-1`, the sync applies the build commands, publish directory, rewrite rule, and health check to the existing services rather than creating duplicates. If Render asks how to handle existing resources, choose to adopt them. Values marked `sync: false` stay whatever is already set in the dashboard.

If Render reports a name conflict or appends a suffix (for example `trustdent-1-2`), the Blueprint treated the service as new. Cancel the sync, delete the duplicate, and set the existing static site's Build Command to `npm install && npm run build --workspace @dentalbro/client` and Publish Directory to `apps/client/dist` by hand.

## API (Render web service)

```text
Build: npm install && npm run build --workspace @dentalbro/server
Start: npm run start --workspace @dentalbro/server
Health check: /api/health
```

Set `MONGO_URI` and `CLIENT_URL` in the Render dashboard. Render supplies `PORT`. `CLIENT_URL` accepts a comma-separated list of allowed frontend origins. The API does not require authentication secrets.

## Client (Render static site)

```text
Build: npm install && npm run build --workspace @dentalbro/client
Publish: apps/client/dist
Rewrite: /* -> /index.html
```

Set `VITE_API_URL` to the deployed API base URL ending in `/api`, for example `https://trustdent.onrender.com/api`. The value is baked in at build time, so redeploy the static site after changing it.

The publish directory must be `apps/client/dist`, not `dist`. A service configured with Render's default `npm install && npm run build` and publish directory `dist` fails with `Publish directory dist does not exist` because this repo builds to the workspace folder.

`apps/client/public/_redirects` also provides the SPA fallback for other static hosts. Vite copies it into `dist`.

## Continuous deployment from Git

`render.yaml` sets `autoDeployTrigger: checksPass` on both services, so Render deploys a branch commit only after its GitHub checks pass.

`.github/workflows/ci.yml` runs `npm ci` and `npm run build` on every push to `main` and every pull request. That build typechecks the client and compiles the shared package and server. Configure the repo's default branch as `main` for the push trigger to match.

MongoDB must be reachable from the API host, and `CLIENT_URL` must match the deployed frontend origin.
