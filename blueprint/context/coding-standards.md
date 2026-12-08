# Coding Standards

> These reflect the conventions this codebase already uses. Update them when the
> project's real conventions change; do not import defaults from another stack.

## TypeScript

- Strict mode is on through `tsconfig.base.json`; keep it on.
- No `any`. Use precise types or `unknown` with narrowing.
- Shared contracts live in `packages/shared` (`IProduct`, `IOrder`,
  `IApiResponse`, `PRODUCT_CATEGORIES`, `ACADEMIC_YEARS`). Both apps import from
  `@dentalbro/shared` instead of redefining shapes.
- Server and shared are ESM with NodeNext resolution: relative imports end in
  `.js` even when the source is `.ts` (for example `./order.service.js`).
- Use `import type` for type-only imports.
- Prefer inference for locals; annotate exported functions, props, and API
  payloads.

## React and the client

- Functional components only, with hooks for state and side effects.
- Organize by feature under `src/features/<feature>/` with `pages/`, `components/`,
  `hooks/`, and `context/` as needed. Shared chrome goes in `src/components/`.
- Cross-cutting client state uses React context. The cart is the existing example
  (`CartContext` plus `useCart`), persisted to localStorage under one storage key.
- Data fetching uses the shared Axios instance in `src/api/axiosClient.ts` and
  `VITE_API_URL`, not ad-hoc `fetch` calls.
- Effects that fetch must clean up: abort in-flight requests with
  `AbortController` and clear timers on unmount. Debounce rapid query changes.
- Handle loading, error, and empty states explicitly; show skeletons while
  loading and a `role="alert"` message on failure.
- Use `react-router-dom` `Link`/`NavLink` for navigation and URL search params
  for filter state, so views are linkable.

## Server and API

- Module per feature under `src/modules/<feature>/`: `*.routes.ts`,
  `*.controller.ts`, `*.service.ts`, `*.model.ts`.
- Routes only wire paths to controllers. Controllers parse the request, call a
  service, and shape the response. Services hold business logic and database
  access. Models hold the Mongoose schema.
- Mount feature routes under `/api/<resource>` in `src/app.ts`.
- Every JSON response uses the shared envelope:
  `{ success: boolean, data: T | null, message: string }`.
- Validate request input explicitly in the controller or service (the project
  does not use a schema-validation library). Return `400` for bad input, `404`
  for missing resources, and let unexpected errors reach the error middleware.
- Controllers use `try { ... } catch (error) { next(error); }`; do not swallow
  errors or format them ad hoc when the middleware already covers them.
- Re-derive money and product data on the server. Never trust client-supplied
  prices, names, or totals; reject out-of-stock items.

## Data and persistence

- MongoDB through Mongoose. There is no ORM or migration tool; schema changes
  ship in the model and are exercised by the seed script.
- Reuse shared enums in schemas (`PRODUCT_CATEGORIES`, `ACADEMIC_YEARS`) so the
  API, database, and client cannot drift.
- Use `{ timestamps: true }` for created/updated fields.
- Catalog data is created by `apps/server/src/seed.ts`; keep it idempotent and
  safe to rerun.
- The order stores an item snapshot (name, price, quantity) so later product
  edits do not rewrite historical orders.

## Styling

- Tailwind CSS v4 is imported once with `@import "tailwindcss"` in
  `apps/client/src/index.css`.
- The storefront look is a hand-written CSS design system in that same file,
  driven by CSS variables (`--ink`, `--muted`, `--line`, `--brand`,
  `--brand-dark`, `--soft`, `--card`). Reuse those tokens instead of new hex
  values.
- Style with semantic classes (`.hero`, `.product-card`, `.checkout-form`) and
  keep responsive rules mobile-first.
- No inline styles and no shadcn/ui or component library; this project does not
  use one.
- Format prices with `toLocaleString("en-IN")` and the rupee symbol, matching
  existing components.
- Provide a category fallback image for every product view; a missing photo must
  not break layout.

## File organization

```text
apps/client/src/
  api/            Axios client
  components/     Shared navbar, footer
  features/       catalog/ and cart/ (pages, components, hooks, context)
  layouts/        MainLayout
apps/server/src/
  config/         Mongo connection
  middlewares/    Error middleware
  modules/        products/ and orders/
  app.ts          Express app and route mounting
  server.ts       Entry point
  seed.ts         Catalog seed
packages/shared/src/
  types/          Shared product and order contracts
```

## Naming

- Components and their files: PascalCase (`ProductCard.tsx`).
- Hooks: `use` prefix, camelCase file (`useProducts.ts`).
- Server modules: kebab-case with role suffix (`product.service.ts`).
- Functions and variables: camelCase. Constants: SCREAMING_SNAKE_CASE.
- Types and interfaces: PascalCase with an `I` prefix for shared contracts
  (`IProduct`, `IOrderInput`), matching existing code.
- Mongoose models: PascalCase model name with a `Model` export suffix
  (`ProductModel`).

## Security and configuration

- Configure through environment variables: `MONGO_URI`, `PORT`, `CLIENT_URL` on
  the server and `VITE_API_URL` on the client. Never commit real secrets.
- Keep Helmet, the CORS allowlist from `CLIENT_URL`, the rate limiter, and the
  1 MB JSON body limit in place.
- Anything exposed to the client (`VITE_*`) is public; never put secrets there.
- Treat order creation as a trust boundary: validate shapes, look products up by
  id, re-price from the database, and reject missing or out-of-stock items.

## Error handling

- Server: `400` for invalid input, `404` for unknown routes or resources, `429`
  for rate limiting, `500` for unexpected failures. The error middleware maps
  malformed JSON, Mongoose validation errors, and cast errors to `400`.
- Client: surface the API `message` when present, otherwise a readable fallback.
  Keep errors visible (`role="alert"`) rather than silent.
- Never return stack traces or internal error details to clients.

## Testing

No test runner is configured yet. Testing is opt-in and not currently a gate:
there is no `test` command in `AGENTS.md`. Adding a runner is a deliberate setup
task (a build-plan item or `/tests`), not a silent mid-feature install.

- The natural runner for this TypeScript project is Vitest; test files live next
  to source (`*.test.ts`).
- When a runner is added, test pure logic with assertable inputs and outputs:
  input validators, pricing and total calculations, query builders, and formatters.
  Do not unit-test React rendering or integration surfaces; verify those with the
  build and browser evidence.
- An empty suite should fail rather than pass, so "no tests ran" never looks like
  "passed".
- Until a runner exists, verify logic with the build, a running server, and
  focused manual or API evidence.

## Browser verification

For UI and integration behavior, prefer real browser evidence over reading the
code and assuming it works.

- Browser automation is separately opt-in through `/tests browser`. No browser
  test command is declared today, so do not add a runner silently mid-feature.
- Use the dev server (`npm run dev`), browser screenshots, API responses, and the
  production build as evidence instead.
- Browser evidence matters for flows that click, type, submit, navigate, or depend
  on client-side state such as the localStorage cart.
- Browser tests are not part of CI or a Verify command unless the user separately
  chooses that slower gate.

## Code quality

- No commented-out code unless specified.
- No unused imports or variables.
- Keep functions under 50 lines when possible.
- Prefer extracting a service function over growing a controller.

## Comments

Write code that explains itself; comment only what the code cannot say.
Over-commenting is a common AI tell, so resist it.

- Comment the **why**, not the **what**. Delete any comment that restates the code.
- No banner/header blocks, section dividers, or step-by-step narration of obvious
  code. A file does not need a comment announcing each region.
- A comment earns its place only when it captures something the code can't: a
  non-obvious decision, a gotcha or workaround, why a value is what it is, or a
  link to a spec or issue.
- Prefer self-documenting names and small functions over explanatory comments.
- Keep doc comments minimal: a one-line purpose on an exported type or function is
  plenty; don't write JSDoc that just repeats the signature.
- When in doubt, leave the comment out.

## Writing

- No em dashes (U+2014) in generated content: docs, comments, commit messages,
  READMEs, specs. They read as AI-generated.
- Use a hyphen for `term - description` separators; rephrase prose with commas,
  parentheses, or a colon. Avoid en dashes and the ellipsis character too.
