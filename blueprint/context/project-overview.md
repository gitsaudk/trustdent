# Trustdent Supplies - Project Overview

<!-- blueprint:source-hash a54067c8712284cf0fa97119dae54cdf8c885a360a2671e6401408b66bfb7d28 -->

> Guest-checkout dental supplies storefront with staff-managed orders and manual payment tracking.

## Problem

Dental students in India need practical instruments, typodonts and supplies without dealer commissions or hidden markups. Trustdent Supplies shows prices up front, lets students filter by academic year and category, and places an order without a customer account.

Orders are currently coordinated by message, so they are not recorded, statuses are tracked by hand, and payment has no system of record. The planned step is to persist orders and let the owner and staff manage status and manual payment.

## Users

- **Dental students (guests)** - browse, filter, build a cart, and order. No account needed.
- **Owner (`admin`)** - manages orders, payment state, and staff accounts.
- **Staff (`staff`)** - updates order statuses and marks payment received.
- **Access tiers:** public storefront for guests; authenticated admin area for owner and staff. There are no customer accounts.

## Usage model

- Public, internet-facing storefront for one store (single-tenant).
- Buyers are untrusted guests; no customer auth or ownership model exists.
- Internal admin area for a small, trusted staff group, split into `admin` and `staff` roles. Only `admin` manages users.
- Trust boundaries:
  - Order creation must validate input, look products up by id, re-price from the database, and reject missing or out-of-stock items. Never trust client prices, names, or totals.
  - Admin and user-management endpoints require an authenticated session and the correct role.
  - Passwords are hashed, never returned or logged. Session cookies are HTTP-only and Secure in production.
  - The bootstrap owner is created only when no admin exists.
- Deactivation and role changes take effect on the next request because the user is reloaded from the database.
- Expected traffic and order volume are not established. Defaults are a 200-request/15-minute rate limit and a 1 MB JSON body limit.
- Explicit non-requirements: customer accounts, email-based password reset, online payments, multi-currency, real-time inventory, and compliance or audit controls beyond ordinary consumer data handling.

## Features

Build-plan order. Headline feature: catalog browsing.

1. **Monorepo scaffold** - npm workspaces for client, server, and shared types. (shipped)
2. **Product catalog API** - list with year/category/sub-category/search filters, plus detail by id. (shipped)
3. **Storefront home page** - hero, quick category grid, PCC jaw set highlight, benefit strip. (shipped)
4. **Catalog browsing** - URL-backed filters, active filter bar, search, skeletons, empty and error states. (shipped, headline)
5. **FDI numbering guide** - typodont tooth selection aid for PCC practicals. (shipped)
6. **Product detail page** - single product view with category fallback images and add-to-cart. (shipped)
7. **LocalStorage cart** - add, update quantity, remove, clear, and live totals. (shipped)
8. **WhatsApp and email checkout** - itemised message to the owner; does not call the order API. (shipped)
9. **Guest order API** - POST order with validation, server-side re-pricing, out-of-stock rejection. (shipped)
10. **Seed data** - instrument prices plus 32 FDI-numbered typodont teeth. (shipped)
11. **Deployment config** - Render API blueprint, SPA redirects, env var documentation. (shipped)
12. **Remove legacy files** - delete unused `Home.jsx`, `StoreHeader.jsx`, and empty legacy server folders. (next)
13. **Logic test setup** - Vitest, a real test command, and example tests for order validation and pricing. (planned)
14. **Persist checkout orders** - POST the cart to `/api/orders`, confirm with an order reference, then offer optional prefilled WhatsApp. (planned)
15. **Accounts, sign-in, and roles** - email/password accounts, hashed passwords, signed HTTP-only sessions, `admin`/`staff` roles, first-owner bootstrap. (planned)
16. **Admin order management** - authenticated list, filters, details, status changes, manual payment tracking. (planned)
17. **Owner staff management** - admin-only add staff, set or reset passwords, deactivate. (planned)

Deferred, not tracked: online payments, customer accounts, product editing or image upload from the admin area.

## Data model

Shapes below are locked: shared contracts in `packages/shared` are consumed by both apps, and schema enums come from that package. User and role types are added to the shared package in feature 15.

### Product (MongoDB, `ProductModel`)

- `_id` (ObjectId)
- `name` (string, required, trimmed)
- `description` (string, required, trimmed)
- `price` (number, minimum 0, INR)
- `category` (enum: `instruments`, `typodonts`, `books`, `deals`, required, indexed)
- `year` (enum: `1st-year`, `2nd-year`, `3rd-year`, `4th-year`, `all`, default `all`, indexed)
- `subCategory` (string, optional, trimmed; carries PCC/FDI labels)
- `imageUrl` (string, required)
- `inStock` (boolean, default true)
- `createdAt`, `updatedAt` (Date, timestamps)
- Text index on `name`, `description`, `subCategory`

### Order (MongoDB, `OrderModel`)

- `_id` (ObjectId)
- `orderNumber` (string, unique; human-readable reference shown to the customer; exact format decided in feature 14)
- `items` (array, at least one):
  - `product` (ObjectId, ref `Product`, required)
  - `name` (string, required; snapshot at order time)
  - `price` (number, minimum 0; snapshot at order time)
  - `quantity` (integer, minimum 1)
- `studentName`, `phone`, `college` (strings, required, trimmed)
- `academicYear` (enum: `ACADEMIC_YEARS`, required)
- `deliveryNotes` (string, default `""`)
- `totalAmount` (number, minimum 0; computed server-side)
- `status` (enum: `pending`, `confirmed`, `dispatched`, `delivered`, `cancelled`; default `pending`)
- `paymentStatus` (enum: `unpaid`, `paid`; default `unpaid`)
- `paidAt` (Date, optional; set when marked paid)
- `createdAt`, `updatedAt` (Date, timestamps)
- Relationship: many orders reference many products; the item snapshot keeps historical names and prices stable.

### User (MongoDB, `UserModel`; planned)

- `_id` (ObjectId)
- `email` (string, required, unique, lowercased, trimmed; login identifier)
- `passwordHash` (string, required; bcrypt, never returned)
- `role` (enum: `admin`, `staff`; default `staff`)
- `active` (boolean, default true)
- `createdAt`, `updatedAt` (Date, timestamps)
- Relationship: staff and owner are the only account holders; orders are not linked to users.

### Cart (client only, no server model)

- Stored in `localStorage` under `dentalbro-cart`.
- Item fields: product id, name, price, imageUrl, category, quantity.
- Not persisted to MongoDB and not tied to a user.

### API contract

- Every JSON response: `{ success: boolean, data: T | null, message: string }` (`IApiResponse`).
- Existing: `GET /api/health`, `GET /api/products` (year, category, subCategory, search), `GET /api/products/:id`, `POST /api/orders`.
- Planned auth: `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`.
- Planned admin: `GET /api/orders` and `GET /api/orders/:id` (authenticated), `PATCH /api/orders/:id` for status and payment, `GET/POST/PATCH /api/users` for admin-only staff management.

## Tech stack

- **npm workspaces** - monorepo for `apps/client`, `apps/server`, `packages/shared`.
- **TypeScript 5.6** - strict mode via `tsconfig.base.json`; no `any`.
- **React 19 + Vite 8** - storefront and admin SPA.
- **React Router 7** - client routes, protected admin routes, URL search-param filters.
- **Tailwind CSS v4 + custom CSS** - `@import "tailwindcss"` plus a CSS-variable design system in `src/index.css`.
- **Axios** - shared client instance using `VITE_API_URL`.
- **Express 5** - API server, module per feature (routes, controller, service, model).
- **Mongoose 9 / MongoDB** - product, order, and user persistence.
- **bcryptjs** - password hashing.
- **Signed HTTP-only session cookie** - authentication without an external provider.
- **Helmet, CORS, express-rate-limit** - security headers, origin allowlist from `CLIENT_URL`, request limiting.
- **Vitest** - server logic tests.
- **tsx** - server dev runner; `tsc` for production builds.
- **Shared package** - `IProduct`, `IOrder`, `IApiResponse`, product constants, plus user and role types.

## Monetization

> TODO (confirm) Product margin is assumed to be the only revenue, with "transparent pricing, no commission" copy and manual payment after the order. Confirm that margin is the only revenue and how manual payment is arranged.

## UI/UX

Calm clinical palette (navy `#183153`, brand blue `#0878bd`, pale blue surfaces, white cards), Inter typography, rounded cards, sticky header with search, mobile-first layout, Indian rupee formatting, category fallback images, and a floating WhatsApp help button.

- `/` - home with hero, quick categories, PCC highlight, catalog.
- `/products` - full catalog with filters and search.
- `/products/:id` and `/product/:id` - product detail.
- `/instruments` - instruments-focused catalog.
- `/typodonts` - PCC and typodont catalog with FDI guide.
- `/cart` and `/checkout` - cart, saved order confirmation, optional WhatsApp message.
- `/admin/login` (planned) - staff sign-in.
- `/admin/orders` and `/admin/orders/:id` (planned) - order list, filters, details, status and payment controls.
- `/admin/users` (planned, admin only) - staff management.

## Deployment

- **API:** Render web service from `render.yaml`, built from the repo root.
  - Build: `npm install && npm run build --workspace @dentalbro/shared && npm run build --workspace @dentalbro/server`
  - Start: `npm run start --workspace @dentalbro/server`
- **Client:** static hosting of `apps/client/dist` after building shared then client; `public/_redirects` provides the SPA fallback.
- **Env vars:** `MONGO_URI`, `PORT` (Render supplies it), `CLIENT_URL`, `VITE_API_URL` (must end in `/api`), `SESSION_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`.
- **Database:** MongoDB reachable from the API host.
- **Health check:** `GET /api/health`.
- **Providers:** no payment provider and no email provider required in this round.
- **Domain:** not configured. > TODO (confirm) target domain and host.

## Open questions

- Monetization is inferred as product margin only. Confirm.
- Deployment domain and host are undecided.
- Expected traffic and order volume are unknown.
- Order reference format and session expiry are intentionally left to `/feature`.
