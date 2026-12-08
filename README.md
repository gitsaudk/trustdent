# Trustdent Supplies

Dental students in India need affordable instruments, typodonts and practical supplies without dealer commissions or hidden markups. Trustdent Supplies is a direct storefront: prices are shown up front, supplies can be filtered by academic year and category, and an order is placed without creating a customer account.

The repository and workspace packages use the `DentalBro` name. It is a TypeScript-first e-commerce MVP with a feature-oriented monorepo structure and a guest-checkout flow.

## Workspace layout

```text
apps/
  client/                       React + Vite + TypeScript storefront
    src/
      api/                      Axios client
      components/               Shared navbar and footer
      features/
        catalog/                Product query hook, cards, filters and skeletons
        cart/                   LocalStorage cart and guest checkout
  server/                       Express + Mongoose + TypeScript API
    src/
      config/                   Mongo connection
      middlewares/              Global error handling
      modules/
        products/               Product schema, service, controller, routes
        orders/                 Order schema, service, controller, routes
      app.ts                    Express setup
      server.ts                 API entry point
      seed.ts                   Sample catalog seed
packages/
  shared/                       Shared TypeScript types and constants
tsconfig.base.json              Shared compiler options
```

## Local development

Requirements: Node.js 20+ and a reachable MongoDB instance.

Create `apps/server/.env`:

```text
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/dentalbro
CLIENT_URL=http://localhost:5173
```

Create `apps/client/.env`:

```text
VITE_API_URL=http://localhost:3000/api
```

Install dependencies and run both applications from the repository root:

```bash
npm install
npm run dev
```

The client runs at `http://localhost:5173`; the API runs at `http://localhost:3000`. To run individually, use `npm run dev --workspace @dentalbro/server` and `npm run dev --workspace @dentalbro/client` in separate terminals.

Seed sample products into the configured database:

```bash
npm run seed
```

## API

All responses use `{ "success": boolean, "data": ..., "message": string }`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health |
| GET | `/api/products` | Product list; accepts `year`, `category`, `subCategory`, and `search` filters |
| GET | `/api/products/:id` | Product details |
| POST | `/api/orders` | Guest checkout with items, student name, phone, college, academic year, and optional delivery notes |

Product categories are `instruments`, `typodonts`, `books`, and `deals`. Academic year values are `1st-year`, `2nd-year`, `3rd-year`, `4th-year`, and `all`. Cart data is stored in browser `localStorage`; no account is required.

## Build and type-check

```bash
npm run build
npm run typecheck --workspace @dentalbro/client
```

## Deploying on Render

Two Render services share this monorepo.

**API (Web Service)**

- Root directory: repository root
- Build command: `npm install && npm run build --workspace @dentalbro/shared && npm run build --workspace @dentalbro/server`
- Start command: `npm run start`
- Environment: `MONGO_URI` (MongoDB Atlas connection string), `CLIENT_URL` (the deployed client origin, comma-separated if there are several)

**Client (Static Site)**

- Root directory: repository root
- Build command: `npm install && npm run build --workspace @dentalbro/shared && npm run build --workspace @dentalbro/client`
- Publish directory: `apps/client/dist`
- Environment: `VITE_API_URL` set to `https://<api-service>.onrender.com/api`
- Rewrite: `/*` to `/index.html` so React Router handles deep links

Run `npm run seed` once from the API service shell to load the catalogue.

Both services deploy from `render.yaml` with `autoDeployTrigger: checksPass`, so Render waits for GitHub checks. `.github/workflows/ci.yml` runs `npm ci` and `npm run build` on every push to `main` and on pull requests; keep `main` as the repository default branch.
