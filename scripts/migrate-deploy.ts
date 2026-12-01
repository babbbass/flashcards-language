/**
 * Applies the pending Prisma migrations (`prisma/migrations/<name>/migration.sql`) to the
 * database in `DATABASE_URL`, typically Turso (`libsql://…` + `DATABASE_AUTH_TOKEN`).
 *
 *   pnpm db:deploy            apply what is pending
 *   pnpm db:deploy --dry-run  only list what is applied and what is pending
 *
 * Why not `prisma migrate deploy`: Prisma's migration engine only speaks to local SQLite
 * files, not to a remote libSQL server. This script does the same job through the libSQL
 * client, and records each migration in Prisma's own `_prisma_migrations` table (same
 * columns, same sha256 checksum), so both tools agree on what was applied.
 *
 * Safe to re-run: applied migrations are skipped. It stops on a migration that was edited
 * after being applied (checksum mismatch) or that failed halfway (unfinished row).
 */
import "@/lib/load-env";
import { createHash, randomUUID } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { type Client, createClient } from "@libsql/client";

const MIGRATIONS_DIR = path.join(process.cwd(), "prisma", "migrations");

type LocalMigration = { name: string; sql: string; checksum: string };

type AppliedMigration = { name: string; checksum: string; isFinished: boolean };

// Same table as `prisma migrate` creates on SQLite
const CREATE_MIGRATIONS_TABLE = `
CREATE TABLE IF NOT EXISTS "_prisma_migrations" (
    "id"                    TEXT PRIMARY KEY NOT NULL,
    "checksum"              TEXT NOT NULL,
    "finished_at"           DATETIME,
    "migration_name"        TEXT NOT NULL,
    "logs"                  TEXT,
    "rolled_back_at"        DATETIME,
    "started_at"            DATETIME NOT NULL DEFAULT current_timestamp,
    "applied_steps_count"   INTEGER UNSIGNED NOT NULL DEFAULT 0
)`;

const sha256 = (text: string) => createHash("sha256").update(text).digest("hex");

/** Migration folders in name order, which is creation order (timestamp prefix). */
const readLocalMigrations = async (): Promise<LocalMigration[]> => {
  const entries = await readdir(MIGRATIONS_DIR, { withFileTypes: true });
  const names = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .toSorted();

  return Promise.all(
    names.map(async (name) => {
      const sql = await readFile(path.join(MIGRATIONS_DIR, name, "migration.sql"), "utf8");
      return { name, sql, checksum: sha256(sql) };
    }),
  );
};

/**
 * Migrations the database knows, rolled-back attempts excluded (as Prisma does). Reads only:
 * a database never migrated has no table yet, which means nothing applied.
 */
const readAppliedMigrations = async (client: Client): Promise<AppliedMigration[]> => {
  const table = await client.execute(
    `SELECT 1 FROM "sqlite_master" WHERE "type" = 'table' AND "name" = '_prisma_migrations'`,
  );
  if (table.rows.length === 0) {
    return [];
  }

  const result = await client.execute(
    `SELECT "migration_name", "checksum", "finished_at" FROM "_prisma_migrations"
     WHERE "rolled_back_at" IS NULL ORDER BY "started_at"`,
  );

  return result.rows.map((row) => ({
    name: String(row.migration_name),
    checksum: String(row.checksum),
    isFinished: row.finished_at !== null,
  }));
};

/** Refuses to go on when the database and the migration files disagree. */
const assertConsistent = (local: LocalMigration[], applied: AppliedMigration[]) => {
  const localByName = new Map(local.map((migration) => [migration.name, migration]));

  for (const appliedMigration of applied) {
    if (!appliedMigration.isFinished) {
      throw new Error(
        `Migration "${appliedMigration.name}" started but never finished: fix the database by hand, then mark the row rolled back.`,
      );
    }
    const localMigration = localByName.get(appliedMigration.name);
    if (!localMigration) {
      throw new Error(
        `Migration "${appliedMigration.name}" is applied but missing from prisma/migrations.`,
      );
    }
    if (localMigration.checksum !== appliedMigration.checksum) {
      throw new Error(
        `Migration "${appliedMigration.name}" was edited after being applied (checksum mismatch).`,
      );
    }
  }
};

/**
 * Keeps a failed migration's error in its row. Best effort: when the connection itself is
 * gone, this write fails too, and its error must not replace the migration's (rethrown by
 * the caller), so it is only reported.
 */
const saveFailureLogs = async (client: Client, id: string, migrationError: unknown) => {
  try {
    await client.execute({
      sql: `UPDATE "_prisma_migrations" SET "logs" = ? WHERE "id" = ?`,
      args: [String(migrationError), id],
    });
  } catch (logsError) {
    console.error(new Error("Could not save the failure logs", { cause: logsError }));
  }
};

/**
 * Runs one migration script, recorded like Prisma does: a row when it starts, its end time
 * when it is done. Not in a transaction: Prisma's SQLite scripts toggle `PRAGMA foreign_keys`,
 * which SQLite ignores inside one. A failure leaves the row unfinished, which blocks later runs.
 */
const applyMigration = async (client: Client, migration: LocalMigration) => {
  const id = randomUUID();
  await client.execute({
    sql: `INSERT INTO "_prisma_migrations" ("id", "checksum", "migration_name", "started_at")
          VALUES (?, ?, ?, ?)`,
    args: [id, migration.checksum, migration.name, Date.now()],
  });

  try {
    await client.executeMultiple(migration.sql);
  } catch (error) {
    await saveFailureLogs(client, id, error);
    throw new Error(`Migration "${migration.name}" failed`, { cause: error });
  }

  await client.execute({
    sql: `UPDATE "_prisma_migrations" SET "finished_at" = ?, "applied_steps_count" = 1
          WHERE "id" = ?`,
    args: [Date.now(), id],
  });
};

const main = async () => {
  const isDryRun = process.argv.includes("--dry-run");
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }

  const client = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN });
  try {
    const local = await readLocalMigrations();
    const applied = await readAppliedMigrations(client);
    assertConsistent(local, applied);

    const appliedNames = new Set(applied.map((migration) => migration.name));
    const pending = local.filter((migration) => !appliedNames.has(migration.name));
    console.log(`Database: ${new URL(url).host || url}`);
    console.log(`${applied.length} applied, ${pending.length} pending`);

    if (isDryRun) {
      for (const migration of pending) {
        console.log(`  pending  ${migration.name}`);
      }
      return;
    }

    if (pending.length > 0) {
      await client.execute(CREATE_MIGRATIONS_TABLE);
    }
    for (const migration of pending) {
      await applyMigration(client, migration);
      console.log(`  applied  ${migration.name}`);
    }
  } finally {
    client.close();
  }
};

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
