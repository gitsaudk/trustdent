# Feature: Remove legacy files

**From build-plan:** feature 12
**Build attempt:** 1
**Status:** verified
**Branch:** `feature/remove-legacy-files`

## Goal

Delete the unused legacy client files and empty legacy server folders so the repository reflects the live structure. No live behavior, route, style, or server code changes.

## In scope

- Delete `apps/client/src/pages/Home.jsx`. It is not imported by `App.tsx` or any live module, and it imports `../api/axios`, which does not exist.
- Delete `apps/client/src/components/StoreHeader.jsx`. Only `Home.jsx` imports it, and it imports `../context/useAuth`, which does not exist. This also discards its one uncommitted edit, a brand label change from `DentalBro` to `TrustDent` in dead code.
- Remove the now-empty `apps/client/src/pages/` directory.
- Remove the empty legacy server directories `apps/server/routes/`, `apps/server/controllers/`, `apps/server/models/`, `apps/server/middleware/`, and `apps/server/config/`. The live server code is under `apps/server/src/`.
- Confirm the production build and the storefront routes still work.

## Out of scope

- Editing `App.tsx`, `Navbar.tsx`, `Footer.tsx`, `axiosClient.ts`, or any file under `apps/server/src/`.
- Behavior, copy, styling, dependency, TypeScript, or configuration changes.
- Deleting non-empty directories or any file not named above.
- Setting up a test runner or tests. Feature 13 owns that.
- Updating the build plan, creating a commit, merging, or pushing.

## Build loop

- Review after each step. Config has `workflow.stepReview` set to `feature`, so `/implement` stops for review at each step.
- Config has `workflow.checkpointCommits` set to `disabled`, so no checkpoint commit is offered automatically. `/complete` creates the final feature commit.
- If a repository-wide search finds a live importer of either deleted file, stop and report instead of deleting.

## Build steps

- [x] 1. Confirm the deletion set is dead code and the server folders are empty.
  - Search the repository for `StoreHeader`, `pages/Home`, `../api/axios`, and `../context/useAuth`.
  - Confirm the only matches are inside the two files being deleted.
  - Confirm the five `apps/server/` legacy directories contain zero files recursively and that live modules are under `apps/server/src/`.
  - **Done when:** the search shows no live importer and every directory in the deletion set is empty apart from `Home.jsx` in `src/pages/`.

- [x] 2. Delete the two legacy client files.
  - Remove `apps/client/src/pages/Home.jsx` and `apps/client/src/components/StoreHeader.jsx`.
  - Keep the staged-worktree status clean by using `git rm` for these staged paths, or delete them and report the exact `git status` result if `git rm` is unavailable without a commit.
  - **Done when:** both files are absent, no other source file changed, and `git status` shows only their deletion.

- [x] 3. Remove the empty directories.
  - Delete `apps/client/src/pages/` only if it is empty.
  - Delete the five legacy `apps/server/` directories only if each is empty recursively.
  - **Done when:** the six directories no longer exist and no non-empty directory was removed.

- [x] 4. Verify the build and storefront routes.
  - Run `npm run build` from the repository root.
  - Start `npm run dev` briefly and load `/`, `/products`, `/instruments`, and `/typodonts`.
  - **Done when:** the build exits 0, all four routes render the existing catalog UI, and the browser console has no new errors.

## Files / areas

- `apps/client/src/pages/Home.jsx` (delete)
- `apps/client/src/components/StoreHeader.jsx` (delete)
- `apps/client/src/pages/` (remove if empty)
- `apps/server/routes/` (remove if empty)
- `apps/server/controllers/` (remove if empty)
- `apps/server/models/` (remove if empty)
- `apps/server/middleware/` (remove if empty)
- `apps/server/config/` (remove if empty)

## Data / contracts

- No data model, schema, API, route, or shared-type changes.
- No user-visible behavior changes. The deleted files are unreachable from the live entry point `apps/client/src/main.tsx` through `App.tsx`.

## Testing

- No test runner is configured; feature 13 adds Vitest.
- Verification is the production build plus a short manual smoke of the four storefront routes.
- No browser test command is declared, so no automated browser test is added here.

## Notes for the AI

- The repository has no commits yet and the app files are staged. Deleting a staged file can leave an `AD` status. Prefer `git rm` for the two files so the index reflects the deletion, but never commit.
- `StoreHeader.jsx` has an uncommitted brand-label edit. Deleting it is intentional per this feature; call the discard out in the step review.
- `App.tsx` imports `./features/catalog/pages/HomePage`, which is live. Do not confuse it with `src/pages/Home.jsx`.
- Leave `prototypes/`, `blueprint/`, and all live components untouched.
- If `npm run build` fails for a reason unrelated to these deletions, stop and report it rather than fixing it inside this feature.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":5032,"specSha256":"15cfdc51dfaa24f640e42dc6ba3088dabf8cbb6f8026152c0f2afb1af601cfdd","branch":"refs/heads/feature/remove-legacy-files","head":"f571ce1a1932ca9fd5f65e5cbec7274b9178dfab","baseRef":"refs/heads/master","baseCommit":"f571ce1a1932ca9fd5f65e5cbec7274b9178dfab","sourceTree":"33ad550f2159788882674e460bbb46740b9268d8","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

```powershell
Test-Path apps/client/src/pages/Home.jsx
Test-Path apps/client/src/components/StoreHeader.jsx
npm run dev
```

Expected:

`False`, then `False`, then open `http://localhost:5173/` and `http://localhost:5173/products`. The catalog renders normally and the terminal shows no missing-import error.

This proves:

The legacy files are gone and the live storefront still runs.
