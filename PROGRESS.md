# Milestone 1 · Local checks passed, external checks pending

## Done

1. Wrote PLAN.md and AGENTS.md first. Captured the reference at 1440 and 390 CSS pixels before designing. Chose LiltDesk as the APP_NAME default.
2. Set up strict Next.js, Tailwind, a shadcn-style button, pnpm lockfile, GitHub Actions, Compose, PostgreSQL with vector, Redis, versioned Drizzle migrations and a restricted app login.
3. Implemented Better Auth email and password, conditional Google and Resend, workspace creation and switching, owner and admin editing, member read access and RLS for workspace profiles. Better Auth owns its identity and organization tables.
4. Passed frozen install, typecheck, Biome lint, four Vitest checks, production build and one Playwright flow in Edge. Verified sign-up, invalid workspace rejection, switching, persistence, sign-out, sign-in and second-account denial. Captured 16 light and dark screenshots under test-results at 390 and 1440. Ran seed twice and confirmed one workspace.
5. Added README, environment template, CI and milestone-specific deployment and operations notes.

## Next

Verify external sign-in and email invitations, then start milestone 2 with tenant-scoped agents, sources and a separate ingestion worker. Keep the later release gates in PLAN.md open.

## Open problems

GitHub Actions has only been configured. Its hosted run is unverified. Local browser tests create isolated accounts in the development database. The workspace selector uses the URL and live membership. RLS covers the application profile table, while the Better Auth tables rely on its authorization and explicit membership checks. Production security review, retention and load tests are pending.

## Blocked

- Google OAuth needs GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET. Register the callback in README.md.
- Live verification and invitation delivery need RESEND_API_KEY and a verified EMAIL_FROM.
- Later live checks need R2, model providers, Sentry and Dodo test credentials, product IDs and webhook secret. Yearly prices and top-up amounts remain undecided.
