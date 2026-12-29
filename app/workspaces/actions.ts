"use server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { description, workspaceId } from "@/lib/validation";
import { workspace } from "@/lib/workspaces";
export async function save(id: string, content: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || !workspaceId.safeParse(id).success || !description.safeParse(content).success)
    return false;
  return Boolean(await workspace(session.user.id, id, content));
}
