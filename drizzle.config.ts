import "dotenv/config";
import { defineConfig } from "drizzle-kit";

if (!process.env.MIGRATION_DATABASE_URL) throw Error("Missing MIGRATION_DATABASE_URL");
export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url: process.env.MIGRATION_DATABASE_URL },
});
