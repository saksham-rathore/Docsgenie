import "dotenv/config";
import { randomUUID } from "node:crypto";
import { eq, inArray, sql } from "drizzle-orm";
import { afterAll, beforeAll, expect, it } from "vitest";
import { member, organization, profile, user } from "../db/schema";
import { db, pool } from "../lib/db";
import { credentials, workspaceName } from "../lib/validation";
import { listWorkspaces, workspace } from "../lib/workspaces";

const a = randomUUID(),
  b = randomUUID(),
  owner = randomUUID(),
  admin = randomUUID(),
  reader = randomUUID(),
  other = randomUUID();
const people = [owner, admin, reader, other];
beforeAll(async () => {
  if (
    !process.env.DATABASE_URL ||
    !["localhost", "127.0.0.1"].includes(new URL(process.env.DATABASE_URL).hostname)
  )
    throw Error("Use a local integration database");
  await db.transaction(async (tx) => {
    await tx
      .insert(user)
      .values(people.map((id) => ({ id, name: id, email: `${id}@example.test` })));
    await tx
      .insert(organization)
      .values([a, b].map((id) => ({ id, slug: id, name: id, createdAt: new Date() })));
    await tx.insert(member).values(
      [
        [owner, a, "owner"],
        [admin, a, "admin"],
        [reader, a, "member"],
        [other, b, "owner"],
      ].map(([userId, organizationId, role]) => ({
        id: randomUUID(),
        userId,
        organizationId,
        role,
        createdAt: new Date(),
      })),
    );
  });
  await workspace(owner, a, "Team A");
  await workspace(other, b, "Team B");
});
afterAll(async () => {
  await db.delete(organization).where(inArray(organization.id, [a, b]));
  await db.delete(user).where(inArray(user.id, people));
  await pool.end();
});
it("rejects invalid names and short passwords", () => {
  expect(workspaceName.safeParse("  ").success).toBe(false);
  expect(credentials.safeParse({ email: "a@example.test", password: "short" }).success).toBe(false);
});
it("scopes the switcher and blocks guessed workspace IDs", async () => {
  expect(await listWorkspaces(owner)).toEqual([{ id: a, name: a, role: "owner" }]);
  expect(await workspace(owner, b)).toBeNull();
  expect(await workspace(other, a, "overwrite")).toBeNull();
});
it("allows admins to edit and members only to read", async () => {
  expect(await workspace(admin, a, "Shared")).toMatchObject({ description: "Shared" });
  expect(await workspace(reader, a, "Edit")).toBeNull();
  expect(await workspace(reader, a)).toEqual({ description: "Shared", role: "member" });
});
it("enforces RLS even without an application filter and resets pooled scope", async () => {
  await db.transaction(async (tx) => {
    await tx.execute(
      sql`select set_config('app.user_id',${reader},true),set_config('app.workspace_id',${a},true)`,
    );
    expect((await tx.select().from(profile)).map((row) => row.workspaceId)).toEqual([a]);
    expect(
      await tx
        .update(profile)
        .set({ description: "write" })
        .where(eq(profile.workspaceId, a))
        .returning(),
    ).toEqual([]);
    await tx.execute(sql`select set_config('app.workspace_id',${b},true)`);
    expect(await tx.select().from(profile)).toEqual([]);
  });
  expect(await db.select().from(profile)).toEqual([]);
});
