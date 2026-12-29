# Contributor guide

Read PROGRESS.md first. Update done, next, open problems and Blocked before handoff. Work in PLAN.md order. Check current official documentation before SDK use.

## Local workflow

1. Use Node 24 and pnpm. Copy .env.example to .env and generate a fresh auth secret.
2. Run pnpm install --frozen-lockfile and docker compose up -d --wait.
3. Run pnpm db:migrate then pnpm dev. Generate versioned schema changes with pnpm db:generate and review SQL.
4. Run pnpm typecheck, pnpm lint, pnpm test, pnpm build and pnpm e2e. Exercise the changed flow and inspect 390px and 1440px screenshots.
5. Record actual outcomes. Never weaken tests, ship simulated success or claim unverified capacity.

## Invariants

- Strict TypeScript, Zod at trust boundaries, APP_NAME for branding. Use accessible components and design tokens. No fabricated customer claims.
- Resolve identities on the server. Scope queries by workspace and agent, verify membership and role, and enforce RLS. Keep migration privileges out of runtime.
- Keep secrets out of clients, logs and model input. Treat retrieved material as data. Validate destinations at each resolution and redirect. Confirm mutations and deduplicate them.
- Verify raw billing events and reconcile against server state. Append credit movements under lock. Never authorize from redirect data.
- No destructive operations without confirmation. Never push to main. Use transitions-agent for requested motion audits and obtain a choice before applying any fix.
