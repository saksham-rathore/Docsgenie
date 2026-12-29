# Deploying the workspace milestone

This guide covers the web app and database. It does not cover a full SaaS release. Worker, billing and production hardening remain pending.

1. Use Node 24 with pnpm 11.0.9. Run `pnpm install --frozen-lockfile`. Run the CI checks against an isolated disposable database before deployment.
2. Provision PostgreSQL 17 with pgvector available. Create a non-owner login called lilt_app without superuser or BYPASSRLS privileges. Require verified TLS. Use a separate migration account that owns the schema and can enable vector. Run `pnpm db:migrate` once with MIGRATION_DATABASE_URL set in that job. Keep this credential out of the app.
3. Set APP_NAME, DATABASE_URL, BETTER_AUTH_URL (the canonical HTTPS origin), BETTER_AUTH_SECRET (at least 32 random bytes), RESEND_API_KEY and EMAIL_FROM in the secret manager. Configure the optional Google pair together. Use the same secret and origin across replicas. Restrict inbound traffic to the trusted reverse proxy and replace forwarded client IP headers there.
4. Run `pnpm build` and `pnpm start`. Route to port 3107. Budget eight application connections per process plus migration and administration headroom. Redis is prepared locally for the future worker.
5. Verify email confirmation, sign-in, workspace creation, invitations, session persistence across replicas, and access denial for another account in staging. Keep public traffic disabled until these and the remaining release gates in PLAN.md pass.
