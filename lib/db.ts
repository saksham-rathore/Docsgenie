import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalDB = globalThis as typeof globalThis & { liltPool?: Pool };
export const pool =
  globalDB.liltPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 8,
    connectionTimeoutMillis: 5000,
  });
globalDB.liltPool = pool;
export const db = drizzle(pool);
