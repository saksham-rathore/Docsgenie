import { and, asc, eq, sql } from "drizzle-orm";
import { member, organization, profile } from "../db/schema";
import { db } from "./db";
import { canEdit, description, role, workspaceId } from "./validation";
export function listWorkspaces(userId: string) {
  return db
    .select({ id: organization.id, name: organization.name, role: member.role })
    .from(member)
    .innerJoin(organization, eq(organization.id, member.organizationId))
    .where(eq(member.userId, userId))
    .orderBy(asc(organization.name), asc(organization.id));
}
export function workspace(userId: string, rawId: string, update?: string) {
  const id = workspaceId.parse(rawId);
  return db.transaction(async (tx) => {
    const [membership] = await tx
      .select({ role: member.role })
      .from(member)
      .where(and(eq(member.userId, userId), eq(member.organizationId, id)))
      .for("share");
    if (!membership || !role.safeParse(membership.role).success) return null;
    await tx.execute(
      sql`select set_config('app.workspace_id',${id},true),set_config('app.user_id',${userId},true)`,
    );
    if (update !== undefined) {
      if (!canEdit(membership.role)) return null;
      const value = description.parse(update);
      await tx
        .insert(profile)
        .values({ workspaceId: id, description: value })
        .onConflictDoUpdate({ target: profile.workspaceId, set: { description: value } });
    }
    const [row] = await tx.select().from(profile).where(eq(profile.workspaceId, id));
    return { role: membership.role, description: row?.description ?? "" };
  });
}
