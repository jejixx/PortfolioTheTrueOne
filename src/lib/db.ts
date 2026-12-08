import postgres from "postgres";

const connectionString =
  process.env.DATABASE_URL ??
  process.env.POSTGRES_URL ??
  process.env.POSTGRES_URL_NON_POOLING;

export const sql = connectionString
  ? postgres(connectionString, { max: 1, prepare: false })
  : null;

export function requireDatabase() {
  if (!sql) {
    throw new Error(
      "Database is not configured. Set DATABASE_URL or POSTGRES_URL.",
    );
  }

  return sql;
}
