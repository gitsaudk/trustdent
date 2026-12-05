# Deployment

The backend and frontend share the repository root as an npm workspaces monorepo. Configure a backend service with the repository root as its working directory:

```text
Build: npm install && npm run build --workspace @dentalbro/shared && npm run build --workspace @dentalbro/server
Start: npm run start --workspace @dentalbro/server
```

Set `MONGO_URI`, `PORT` (Render supplies it), and `CLIENT_URL` in the hosting provider's environment settings. The API does not require authentication secrets.

For a static frontend deployment, use `apps/client` as the root directory if the provider supports workspace dependencies from the repository root. Otherwise build from the repository root with `npm install && npm run build --workspace @dentalbro/shared && npm run build --workspace @dentalbro/client`, then publish `apps/client/dist`. Set `VITE_API_URL` to the deployed API base URL ending in `/api`.

The `render.yaml` blueprint configures the API service from the monorepo root. MongoDB must be reachable from the host, and `CLIENT_URL` must match the deployed frontend origin.
