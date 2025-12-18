import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

if (!process.env.DB_URL) {
  console.warn("Missing DB_URL environment variable. Database connection will not be established.");
}

export const pool = process.env.DB_URL ? new Pool({ connectionString: process.env.DB_URL }) : null;
export const db = pool ? drizzle(pool, { schema }) : null;
