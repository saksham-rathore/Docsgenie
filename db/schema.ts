import {
  bigint,
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

const id = () => text().primaryKey();
const date = () => timestamp({ withTimezone: true });
const stamps = () => ({
  createdAt: date().defaultNow().notNull(),
  updatedAt: date().defaultNow().notNull(),
});
export const user = pgTable("user", {
  id: id(),
  name: text().notNull(),
  email: text().unique().notNull(),
  emailVerified: boolean().default(false).notNull(),
  image: text(),
  ...stamps(),
});
const userRef = () =>
  text()
    .notNull()
    .references(() => user.id, { onDelete: "cascade" });
export const organization = pgTable("organization", {
  id: id(),
  name: text().notNull(),
  slug: text().unique().notNull(),
  logo: text(),
  metadata: text(),
  createdAt: date().notNull(),
});
const orgRef = () =>
  text()
    .notNull()
    .references(() => organization.id, { onDelete: "cascade" });
export const session = pgTable(
  "session",
  {
    id: id(),
    token: text().notNull().unique(),
    expiresAt: date().notNull(),
    ipAddress: text(),
    userAgent: text(),
    userId: userRef(),
    activeOrganizationId: text().references(() => organization.id, { onDelete: "set null" }),
    ...stamps(),
  },
  (t) => [index().on(t.userId)],
);
export const account = pgTable(
  "account",
  {
    id: id(),
    accountId: text().notNull(),
    providerId: text().notNull(),
    userId: userRef(),
    accessToken: text(),
    refreshToken: text(),
    idToken: text(),
    accessTokenExpiresAt: date(),
    refreshTokenExpiresAt: date(),
    scope: text(),
    password: text(),
    ...stamps(),
  },
  (t) => [index().on(t.userId), unique().on(t.providerId, t.accountId)],
);
export const verification = pgTable(
  "verification",
  {
    id: id(),
    identifier: text().notNull(),
    value: text().notNull(),
    expiresAt: date().notNull(),
    ...stamps(),
  },
  (t) => [index().on(t.identifier)],
);
export const member = pgTable(
  "member",
  {
    id: id(),
    organizationId: orgRef(),
    userId: userRef(),
    role: text().notNull(),
    createdAt: date().notNull(),
  },
  (t) => [unique().on(t.organizationId, t.userId), index().on(t.userId)],
);
export const invitation = pgTable(
  "invitation",
  {
    id: id(),
    organizationId: orgRef(),
    email: text().notNull(),
    role: text(),
    status: text().notNull(),
    inviterId: userRef(),
    expiresAt: date().notNull(),
    createdAt: date().defaultNow().notNull(),
  },
  (t) => [index().on(t.organizationId), index().on(t.email)],
);
export const rateLimit = pgTable("rateLimit", {
  id: id(),
  key: text().unique().notNull(),
  count: integer().notNull(),
  lastRequest: bigint({ mode: "number" }).notNull(),
});
export const profile = pgTable("workspace_profile", {
  workspaceId: text("workspace_id")
    .primaryKey()
    .references(() => organization.id, { onDelete: "cascade" }),
  description: text().notNull(),
}).enableRLS();
