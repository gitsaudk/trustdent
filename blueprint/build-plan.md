# Build Plan

List the features that make up your project, high level and in rough build order.
Keep each item to one line; the details come later in `/feature`.

Shipped features are checked. The next unchecked item is what `/feature` picks up
by default.

Run `/feature` to spec the next unchecked item, or `/feature 2` to pick one.
Keep completed items checked and append new features as the project grows.
Do not renumber completed features; their archived specs refer to those IDs.

Scaffolding the app and prototyping its look are pre-build steps, not features.

## Your features

### Shipped

- [x] 1. **Monorepo scaffold** - npm workspaces for `apps/client`, `apps/server`, `packages/shared`, with shared TypeScript config and types.
- [x] 2. **Product catalog API** - Express routes for product list (year, category, sub-category, search) and product detail.
- [x] 3. **Storefront home page** - hero, quick category grid, PCC jaw set highlight, benefit strip, and brand styling.
- [x] 4. **Catalog browsing** - URL-backed filters, active filter bar, search, skeletons, and empty/error states.
- [x] 5. **FDI numbering guide** - typodont tooth selection aid for PCC practicals.
- [x] 6. **Product detail page** - single product view with category fallback images and add-to-cart.
- [x] 7. **LocalStorage cart** - add, update quantity, remove, clear, and live totals via React context.
- [x] 8. **WhatsApp and email checkout** - itemised order message sent to the store owner from the cart.
- [x] 9. **Guest order API** - POST order with validation, server-side re-pricing, and out-of-stock rejection.
- [x] 10. **Seed data** - instrument prices plus 32 FDI-numbered typodont teeth.
- [x] 11. **Deployment config** - Render API blueprint, SPA redirects, and environment variable documentation.

### Roadmap

- [x] 12. **Remove legacy files** - delete unused `Home.jsx` and `StoreHeader.jsx`, and the empty legacy server folders, without touching live code.
- [ ] 13. **Logic test setup** - add Vitest, a real test command, and example tests for order validation and pricing.
- [ ] 14. **Persist checkout orders** - POST the cart to `/api/orders` on submit, show a confirmation with an order reference, then offer an optional prefilled WhatsApp message.
- [ ] 15. **Accounts, sign-in, and roles** - owner and staff accounts with email/password, hashed passwords, signed HTTP-only sessions, `admin`/`staff` roles, and first-owner bootstrap.
- [ ] 16. **Admin order management** - authenticated order list, filters, details, status changes, and manual payment tracking (`unpaid`/`paid`).
- [ ] 17. **Owner staff management** - admin-only screen to add staff, set or reset passwords, and deactivate accounts.

### Deferred, not tracked

- Online payments (for example Razorpay/UPI).
- Customer accounts and order history.
- Product editing or image upload from the admin area.

Item 16 depends on 14 and 15. Item 17 depends on 15.
