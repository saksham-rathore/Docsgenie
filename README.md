# docsgenei

Milestone 1 of docsgenei covers account access and workspace settings. The app reads its display name from APP_NAME. See [the plan](PLAN.md) for later milestones and [progress](PROGRESS.md) for verification and blockers.

## Local setup

Use Node 24, pnpm 11.0.9 and Docker Compose. Run these commands from the repository root in PowerShell.

1. Install dependencies with `pnpm install --frozen-lockfile`.
2. Create a local environment once with the command below. It refuses to overwrite an existing file.

   ```powershell
   node -e "const fs=require('node:fs');fs.writeFileSync('.env',fs.readFileSync('.env.example','utf8').replace('BETTER_AUTH_SECRET=','BETTER_AUTH_SECRET='+require('node:crypto').randomBytes(36).toString('hex')),{flag:'wx'})"
   ```

3. If Windows reserves port 55439, set LOCAL_DB_PORT and both database URLs in .env to the same available port. Start PostgreSQL with pgvector and Redis using `docker compose up -d --wait`.
4. Apply versioned schema changes with `pnpm db:migrate`.
5. Run `pnpm dev` and open [localhost on port 3107](http://localhost:3107). Choose Get started free to create an account and a workspace. Sign out from the workspace menu.

Explore the [use cases](http://localhost:3107/#solutions) by hovering over a cube, tapping it, or focusing it and pressing Enter. Escape closes an example. Select the title below a cube for the full demo. The [feature selector](http://localhost:3107/#features) and examples use scripted conversations.

The public homepage includes a separate [channel showcase](http://localhost:3107/#channels). Light mode is the default. Select a theme in the [footer](http://localhost:3107/#footer) to save it in this browser. Visit [pricing](http://localhost:3107/pricing) to compare proposed plans or [sign in](http://localhost:3107/account?mode=login) to access your workspaces.

## Accounts and workspaces

The local flow supports email and password without outgoing mail. Set both RESEND_API_KEY and EMAIL_FROM to enable verification and invitation mail. Use a verified sender. Non-loopback origins require mail configuration. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET together and register BETTER_AUTH_URL followed by /api/auth/callback/google as the OAuth redirect.

Owners and admins can edit a shared description. Members can read it. Each workspace URL is checked against the current account. Better Auth manages organization membership. Drizzle scopes profile queries and the database independently enforces access through RLS.

To seed an existing account, set SEED_EMAIL and SEED_WORKSPACE to the intended email and workspace name in the environment and run `pnpm seed`. The script skips existing names for that account. It never creates example customers.

## Checks

Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, then `pnpm e2e`. Use the local database with external mail disabled and stop any server on 3107 first. Integration tests use PostgreSQL. Playwright starts the production build and creates unique test accounts and workspaces in the local database. Screenshots go to test-results. Windows uses Edge. On Linux install Chromium with `pnpm exec playwright install --with-deps chromium`.

## Operations

Compose credentials are for local development only. The database bootstrap creates a restricted login called lilt_app. Provision that role separately on hosted PostgreSQL, using a fresh password and no ownership or RLS bypass. Give only the migration job MIGRATION_DATABASE_URL. The runtime uses DATABASE_URL. Keep the auth secret stable across replicas.

Check `docker compose ps` for health and `docker compose logs --tail 50 db` for database startup errors. Run `docker compose stop` to stop services without removing volumes. Never reset a volume as a migration recovery step.
