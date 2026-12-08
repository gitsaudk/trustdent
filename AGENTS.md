# AGENTS.md

Instructions for AI coding agents working in this project. This is the cross-tool
entry point: Codex, Google Antigravity, OpenCode, and other compatible tools read
`AGENTS.md`.

Claude Code, Codex, and every other AI tool must not add AI attribution to
commits or pull requests, including AI `Co-Authored-By` trailers or generated-by
signatures. Preserve genuine human attribution.

## What this is

Trustdent Supplies (repo name DentalBro) is an e-commerce storefront for dental
students in India. Students browse instruments, typodonts and practical supplies
with transparent prices, filter by academic year and category, build a
localStorage cart, and send the order to the store owner over WhatsApp or email.
A React/Vite client and an Express/Mongoose API share types through an npm
workspaces monorepo.

## Proportional engineering

Build for established requirements, not hypothetical scale, threats, or future
flexibility. Reuse existing code, the standard library, native platform features,
and installed dependencies before adding machinery.

- Unknown scale or extensibility defaults to the smaller reversible design. Do
  not infer enterprise, multi-tenant, hostile-user, or compliance requirements.
- Derive trust and data-integrity boundaries from actual reachability: untrusted
  input, auth/session/ownership, shared persisted data, destructive operations,
  payments, secrets, and sensitive data.
- Ask only when an unknown materially changes behavior, architecture, persisted
  data, interoperability, a real security boundary, or cost. Otherwise choose the
  simplest repository-native implementation.
- Add an abstraction, dependency, service, configuration surface, compatibility
  layer, or security mechanism only for a current requirement.
- Simplicity never removes real trust-boundary validation, data-loss prevention,
  accessibility, explicit security requirements, configured tests, or project rules.
- Stack-specific template standards apply only when the project uses that stack.

## Commands

npm workspaces monorepo. Run commands from the repository root.

- Dev servers: `npm run dev` (client http://localhost:5173, API http://localhost:3000)
- Build: `npm run build` (shared, then client typecheck and Vite build, then server `tsc`)
- Production API: `npm run start`
- Seed catalog: `npm run seed`
- Typecheck client: `npm run typecheck --workspace @dentalbro/client`
- Lint: `npm run lint --workspace @dentalbro/client`

There is no combined Verify command and no test runner yet. `npm run build` is
the closest full check: it typechecks the client and compiles the server and
shared package. Lint currently covers only `.js`/`.jsx` files.

Testing is opt-in. This project has no unit test runner. Adding one is a
deliberate setup task; document the real command here when it exists. Until then,
verify logic with the build, a running server, and focused manual or API evidence.

Browser testing is also opt-in. This project has no browser test command. Use the
dev server, screenshots, API output, and the production build as evidence. Do not
install a browser harness in the middle of an unrelated change.

## Conventions

- Monorepo layout: `apps/client`, `apps/server`, `packages/shared`.
- Client: React 19, Vite, React Router 7, Tailwind v4 plus the custom CSS design
  system in `src/index.css`, Axios.
- Server: Express 5 with Mongoose, one module per feature with routes, controller,
  service, and model files.
- Shared types and constants live in `packages/shared`. Import them instead of
  duplicating shapes.
- Strict TypeScript with no `any`. Server and shared ESM relative imports end in
  `.js`.
- API responses use `{ success, data, message }` and live under `/api`.
- Re-price orders on the server from the database; never trust client-supplied
  prices, names, or totals.
- Client code is organized by feature folder, styled with semantic classes and
  the existing CSS variables, formats prices with `en-IN`, and uses category
  fallback images.
- There are no user accounts or auth. Buyers are guests.

## Working agreements

- Keep one active work item per checkout. Parallel work needs its own clone or
  Git worktree and branch.
- Do not commit, merge, push, deploy, publish, or delete data without explicit
  approval.
- Preserve existing brand, copy, and styling unless the task asks otherwise.
