# Workspace operations

1. For local startup failures, run `docker compose ps` and `docker compose logs --tail 50 db redis`. Check ports 55439, 56379 and 3107. Start missing services with `docker compose up -d --wait`.
2. For schema errors, compare the applied Drizzle migration journal with committed migrations. Check that pgvector is available and lilt_app exists. Apply reviewed migrations with the migration account. Never grant the runtime account database ownership to resolve access errors.
3. For sign-in problems, check the canonical origin, forwarded headers, cookie domain, clock and consistency of the auth secret. Check the verified sender and Google redirect registration. Do not log cookies, mail links or credentials.
4. For suspected tenant leakage, restrict affected traffic immediately. Preserve redacted timestamps and request IDs. Check live memberships, transaction-local scope, role privileges and RLS policies. Reproduce with the integration suite against a separate local database before restoring traffic.
5. For a failed release, roll back the web image only if the applied schema remains compatible. For data recovery, restore a verified backup into an isolated instance, validate membership and profile isolation, and obtain approval before switching traffic or replacing data.
