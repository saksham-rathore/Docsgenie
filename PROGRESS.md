# Milestone 1 · Local checks passed, external checks pending

## Done

1. Wrote PLAN.md and AGENTS.md first. Captured the reference at 1440 and 390 CSS pixels before designing. Chose docsgenei as the APP_NAME default.
2. Set up strict Next.js, Tailwind, a shadcn-style button, pnpm lockfile, GitHub Actions, Compose, PostgreSQL with vector, Redis, versioned Drizzle migrations and a restricted app login.
3. Implemented Better Auth email and password, conditional Google and Resend, workspace creation and switching, owner and admin editing, member read access and RLS for workspace profiles. Better Auth owns its identity and organization tables.
4. Passed frozen install, typecheck, Biome lint, four Vitest checks, production build and one Playwright flow in Edge. Verified sign-up, invalid workspace rejection, switching, persistence, sign-out, sign-in and second-account denial. Captured 16 light and dark screenshots under test-results at 390 and 1440. Ran seed twice and confirmed one workspace.
5. Added README, environment template, CI and milestone-specific deployment and operations notes.

## Public UI update

- Added the original homepage, interactive example conversations, product tour, feature previews and pricing comparison. Account access moved to /account. Existing users can sign in at /account?mode=login.
- Verified typecheck, lint, four Vitest checks, production build and three Playwright tests. Reviewed desktop and mobile screenshots in light and dark themes. Fixed the floating shortcut covering the mobile map and removed hidden duplicate conversations.
- Chat examples are scripted product previews. No live AI or billing was added. Annual estimates are 12 monthly payments until approved prices are available.

## Animated workflow previews

- The homepage shows a scripted order lookup with typing, a send gesture, an order check, a reply and a route drawing. The product tour shows a shipping policy becoming a tested answer, a storefront widget and a new FAQ.
- Both previews play once, pause offscreen and in hidden tabs, support manual playback and show static results for reduced motion. The examples perform no real order lookups, publishing or policy changes.
- Verified typecheck, lint, four Vitest checks, production build and five Playwright flows. Reviewed 390px and 1440px frames, including typing, lookup, final delivery and all four tour steps.

## Channel showcase and pricing

- Added a separate channel preview below Features. It plays Chat bubble, Spotlight, Help center and API in sequence and lets visitors pause, replay or select one layout. All four are illustrative. Voice remains out of scope.
- Light is the default regardless of the device theme. The new four-column footer offers a saved appearance choice. The pricing page keeps the original four plan amounts and presents yearly estimates without enabling checkout.
- Typecheck, lint, four Vitest checks, production build and eight Playwright tests passed again after adjusting footer lettering and mobile prompt wrapping. Reviewed 390px and 1440px layouts.

## docsgenei visual update

- Updated the brand, hero, account pages and pricing. Used the supplied desktop and mobile blue backgrounds and charcoal texture. The source list, order workflow and delivery response are scripted HTML and CSS previews based on the recording. The book control opens a self-paced version.
- Added the three interactive use-case cubes and a shared tool preview. Reviewed the home page and pricing at 390 and 1440 pixels, plus the cube interaction at 320 pixels. The preview supports keyboard, touch and reduced motion.
- Typecheck, lint, four unit tests, the production build and all 12 Playwright tests passed before the final headline wrapping adjustment. After that edit, typecheck, lint, four unit tests and the build passed again. Verified the source, workflow and answer controls in Edge at 390 and 1440 pixels on the running production build.
- On this machine Windows reserved port 55439. Compose now accepts LOCAL_DB_PORT and the local environment uses 45439 for the existing PostgreSQL volume.

## Next

Verify external sign-in and email invitations, then start milestone 2 with tenant-scoped agents, sources and a separate ingestion worker. Keep the later release gates in PLAN.md open.

## Open problems

GitHub Actions has only been configured. Its hosted run is unverified. Local browser tests create isolated accounts in the development database. The workspace selector uses the URL and live membership. RLS covers the application profile table, while the Better Auth tables rely on its authorization and explicit membership checks. Production security review, retention and load tests are pending.

## Blocked

- The supplied Season reference is a screenshot. Exact matching across devices needs a licensed Season webfont. Titles use local Season when available, then bundled upright Newsreader at weight 420. Body paragraphs use bundled Geist at 450.
- Google OAuth needs GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET. Register the callback in README.md.
- Live verification and invitation delivery need RESEND_API_KEY and a verified EMAIL_FROM.
- Later live checks need R2, model providers, Sentry and Dodo test credentials, product IDs and webhook secret. Yearly prices and top-up amounts remain undecided.
