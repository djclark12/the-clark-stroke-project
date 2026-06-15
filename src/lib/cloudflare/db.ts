export function requireDb(db?: D1Database) {
  if (!db) {
    throw new Error("D1 database binding DB is not configured.");
  }
  return db;
}

export function nowIso() {
  return new Date().toISOString();
}
