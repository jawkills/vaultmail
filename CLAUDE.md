# Dispoflare Worktree Instructions

This worktree contains a minimal import of the `jawkills/dispoflare` codebase.

## Current Shape

- Frontend app code lives under `app/`.
- Worker entrypoints live under `workers/`.
- Static assets live under `public/`.
- SDK helpers live under `sdk/`.
- Root config files include `package.json`, `vite.config.ts`, `react-router.config.ts`, `tsconfig*.json`, and `wrangler.jsonc`.

## Working Rules

- Keep the import boundary minimal. Do not add back removed upstream extras such as `.design/` unless explicitly requested.
- Preserve local docs under `docs/migration/` and `docs/superpowers/`.
- Prefer small, surgical edits over broad refactors.
- Use the existing package scripts when verifying changes:
  - `bun run format:check`
  - `bun run format`
  - `bun run lint`
  - `bun run typecheck`

## Notes

- `lint` and `format:check` both run Prettier checks in the imported baseline.
- This file is worktree-local guidance for future implementation tasks, not product documentation.
