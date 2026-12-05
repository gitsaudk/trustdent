# DentalBro

DentalBro is a TypeScript-first e-commerce MVP for dental students. It follows the capstone blueprint's feature-oriented monorepo structure and guest-checkout flow.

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
