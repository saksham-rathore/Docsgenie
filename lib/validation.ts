import { z } from "zod";
export const workspaceId = z.string().trim().min(1).max(128);
export const workspaceName = z.string().trim().min(1, "Enter a workspace name.").max(60);
export const description = z.string().trim().max(240);
export const role = z.enum(["owner", "admin", "member"]);
export const canEdit = (value: unknown) => value === "owner" || value === "admin";
export const credentials = z.object({
  email: z.email().max(254),
  password: z.string().min(12).max(128),
});
