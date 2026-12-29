# docsgenei delivery plan

APP_NAME defaults to docsgenei. Start with a pnpm workspace, a root Next App Router app and independent packages for agent and worker as their milestones land. Stateless web replicas share a pooled PostgreSQL database. Run migrations once with a separate privileged identity. A separately deployed BullMQ worker uses Redis and R2 for retryable ingestion. Resend delivers transactional mail. Redact structured logs and Sentry events.

## Ownership and data

Better Auth owns users, sessions, accounts, verifications, organizations (workspaces), memberships and invitations. An active workspace is a selector only. Check live membership and role for every operation. Tenant transactions set local scope for RLS. Use composite workspace and agent foreign keys for child records.
Agents own settings, allowed domains, hashed keys, encrypted action credentials, sources, revisions, chunks, conversations and runs. Deduplicate by content hash. Store embeddings with HNSW and text with GIN. Hybrid retrieval filters both IDs before ranking. Messages link to evidence and runs record version, timing, usage and tool outcomes.
Workspace billing links Dodo customers and subscriptions. Persist unique webhook IDs before queueing reconciliation. Lock workspace when appending grants, reservations, releases and settlements. Separate expiring monthly grants from persistent top-ups. Never infer access from a redirect.

## Ordered delivery gates

1. Repo, CI, Compose, auth and workspaces. Exercise sign-up, session, organization creation, switching, roles and denied access across tenants.
2. Add agent configuration and sources. Test extraction, crawl boundaries, retry, revision replacement and deletion.
3. Add retrieval, bounded provider loop in packages/agent, playground and 30+ deterministic evals. Verify evidence and abstention.
4. Deploy isolated widget, hosted chat and API. Verify tokens, allowlists, pagination and rate limits.
5. Implement Dodo test checkout, portal, verified events, daily reconciliation and atomic credits. Test late events, renewals, cancellation and 50 simultaneous requests.
6. Add confirmed actions, inbox, analytics, admin, marketing and pricing. Verify handoff and reporting.
7. Review isolation, retention, deletion and failure recovery. Run full Playwright acceptance from signup through exhausted credits and renewed chat. Report measured p50/p95, deployment guide and runbook.

No milestone closes until strict types, lint, tests, production build and hands-on flow pass. Capture 390px and 1440px layouts and inspect keyboard, contrast and overflow. Track external dependencies separately in PROGRESS.md.
