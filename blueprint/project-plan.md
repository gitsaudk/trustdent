# Project Plan

> Your planning doc. It records what the project is, who it serves, and what
> exists today. `/overview` turns this plus `build-plan.md` into the project
> overview used by agents.

## 1. Problem - What problem are we solving?

Dental students in India need affordable instruments, typodonts and practical
supplies without dealer commissions or hidden markups. Trustdent Supplies is a
direct storefront: prices are shown up front, supplies can be filtered by
academic year and category, and an order is placed without creating a customer
account.

The store currently coordinates orders by message, which means orders are not
recorded, statuses are tracked by hand, and payment has no system of record. The
next step is to persist orders, let the owner and staff manage them, and track
manual payment without turning the storefront into a full customer-account
product.

## 2. Users - Who is this for?

- **Dental students (guests)** - browse supplies, filter by academic year and
  category, build a cart, and place an order without an account.
- **Owner (`admin`)** - manages orders, payment state, and staff accounts.
- **Staff (`staff`)** - updates order statuses and marks payment received.
- **Access tiers:** public storefront for guests; authenticated admin area for
  the owner and staff. There are no customer accounts.

## 3. Features - What exists and what is planned?

### Shipped today

- Product catalog API with list, detail, year/category/sub-category filters and
  case-insensitive text search.
- Guest order API that validates input, re-prices items from the database, and
  rejects missing or out-of-stock products.
- Storefront home page with hero, quick category grid, PCC jaw set highlight,
  and benefit strip.
- Catalog browsing with URL-backed filters, active filter bar, skeletons, and
  empty/error states.
- FDI numbering guide for typodont tooth selection.
- Product detail page with category fallback images.
- LocalStorage cart with add, update quantity, remove, clear, and live totals.
- WhatsApp and email checkout that builds a ready-to-send itemised order. It does
  not call the order API today.
- Seed script with real instrument prices and 32 FDI-numbered typodont teeth.
- Render deployment config for the API and SPA redirects for the client.

### Planned

- Persist checkout as a real order, show a confirmation with an order reference,
  then offer an optional prefilled WhatsApp message.
- Email and password sign-in for owner and staff, with `admin` and `staff` roles.
- Admin order management: list, filter, details, status changes, and manual
  payment tracking.
- Owner-managed staff accounts: add staff, set or reset passwords, deactivate.
- A Vitest logic test setup with a real test command.

### Explicit non-goals for this round

- Customer accounts, profiles, or order history.
- Online payment collection.
- Email delivery for invites or password reset.
- Product editing from the admin area.

## 4. Data - What are we storing?

- **Products** (MongoDB): name, description, price (INR), category
  (`instruments`, `typodonts`, `books`, `deals`), academic year, optional
  sub-category, image URL, in-stock flag, timestamps.
- **Orders** (MongoDB): item snapshot (product ref, name, price, quantity),
  student name, phone, college, academic year, delivery notes, total amount,
  order reference, status (`pending`, `confirmed`, `dispatched`, `delivered`,
  `cancelled`), payment state (`unpaid`, `paid`) with paid timestamp,
  timestamps.
- **Users** (MongoDB): email (unique, login identifier), password hash, role
  (`admin`, `staff`), active flag, timestamps.
- **Cart**: browser localStorage only (`dentalbro-cart`). Not persisted to the
  server.
- No customer accounts, saved addresses, payment transactions, or inventory
  counts are stored.

## 5. Tech - What stack are we using?

- npm workspaces monorepo (`apps/client`, `apps/server`, `packages/shared`).
- Client: React 19, Vite 8, React Router 7, Tailwind CSS v4 plus a custom CSS
  design system in `index.css`, Axios.
- Server: Node 20+, Express 5, Mongoose 9 (MongoDB), Helmet, CORS allowlist,
  express-rate-limit, dotenv, tsx for dev.
- Auth: `bcryptjs` password hashing and a signed HTTP-only session cookie. No
  external auth provider.
- Testing: Vitest for server logic.
- Shared package: TypeScript types and constants (`IProduct`, `IOrder`,
  `IApiResponse`, `PRODUCT_CATEGORIES`, `ACADEMIC_YEARS`, user and role types)
  consumed by both apps.
- TypeScript 5.6 with a shared `tsconfig.base.json`.

## 6. Monetize - How will this make money?

> TODO (confirm) Product margin is the assumed revenue model: the store states
> "transparent pricing, no commission", and payment is collected manually (for
> example UPI) after the order. Online payment collection is deferred. Confirm
> that margin is the only revenue and how manual payment is arranged.

## 7. UI/UX - How should this look and feel?

- Store brand is Trustdent Supplies, with DentalBro as the repo/product name.
- Calm clinical palette: deep navy ink `#183153`, brand blue `#0878bd`, pale
  blue surfaces, white cards, thin borders, Inter typography.
- Rounded cards, soft shadows, sticky header with search, category navigation,
  and a floating WhatsApp help button.
- Mobile-first, Indian rupee formatting (`toLocaleString("en-IN")`), FDI tooth
  numbering, and category fallback images so a missing photo never breaks a card.
- Checkout becomes: review cart, enter details, save order, confirmation with
  order reference, optional WhatsApp message.
- Admin area is a separate, functional section: sign-in, order table with status
  filters, order detail, status and payment controls, and user management for
  the owner.
- Copy stays student-facing and informal on the storefront; admin copy is plain
  and operational.

## 8. Deployment - Where and how will this ship?

- API: Render web service defined in `render.yaml`, built from the repo root.
  Build: `npm install && npm run build --workspace @dentalbro/shared && npm run
  build --workspace @dentalbro/server`. Start: `npm run start --workspace
  @dentalbro/server`.
- Client: static hosting of `apps/client/dist` after building shared then client.
  `apps/client/public/_redirects` provides the SPA fallback.
- Environment variables: `MONGO_URI`, `PORT` (Render supplies it), `CLIENT_URL`
  (API allowlist), `VITE_API_URL` (client API base ending in `/api`),
  `SESSION_SECRET`, and `ADMIN_EMAIL` / `ADMIN_PASSWORD` for first-owner
  bootstrap.
- Database: MongoDB must be reachable from the API host.
- Health check: `GET /api/health`.
- Custom domain: not configured yet. > TODO (confirm) target domain and host.
- No payment provider or email provider is required in this round.

## 9. Usage model and constraints

- Public, internet-facing storefront. Guests can browse, build a cart, and place
  orders with no authentication.
- Internal admin area for a small, trusted staff group. Roles are `admin`
  (owner) and `staff`; only `admin` can manage users.
- Single-tenant store for one owner. No multi-tenant or customer role model.
- Trust boundaries that matter:
  - Order creation must keep re-pricing items from the database and rejecting
    out-of-stock products; never trust client-supplied prices, names, or totals.
  - Admin and user-management endpoints must require an authenticated session and
    the correct role.
  - Passwords are hashed, never returned or logged; session cookies are
    HTTP-only and Secure in production.
  - The bootstrap owner is created only when no admin exists.
- Deactivation and role changes take effect on the next request because the user
  is reloaded from the database.
- Expected traffic and order volume: > TODO (confirm). Defaults are a
  200-request/15-minute rate limit and a 1 MB JSON body limit.
- Not a requirement today: customer accounts, self-service password reset by
  email, online payments, multi-currency, real-time inventory, or compliance and
  audit controls beyond ordinary consumer data handling.
