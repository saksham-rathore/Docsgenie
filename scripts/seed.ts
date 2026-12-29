import "dotenv/config";
import { z } from "zod";
import { auth } from "../lib/auth";
import { pool } from "../lib/db";
import { workspaceName } from "../lib/validation";
import { listWorkspaces } from "../lib/workspaces";

async function seed() {
  const { SEED_EMAIL, SEED_WORKSPACE } = z
    .object({ SEED_EMAIL: z.email(), SEED_WORKSPACE: workspaceName })
    .parse(process.env);
  const { rows } = await pool.query('select id from "user" where email = $1', [
    SEED_EMAIL.toLowerCase(),
  ]);
  if (!rows[0]) throw Error("Sign up before seeding a workspace");
  const userId = rows[0].id;
  if ((await listWorkspaces(userId)).some((w) => w.name === SEED_WORKSPACE)) return;
  await auth.api.createOrganization({
    body: { name: SEED_WORKSPACE, userId, slug: crypto.randomUUID() },
  });
}
seed().finally(() => pool.end());
