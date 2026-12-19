import { readFile } from "node:fs/promises";
import path from "node:path";
import { execute, pool, query } from "./db";

// Admin uploads are kept in the database: the host replaces the app folder on every deploy,
// which used to delete files saved on disk.
export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;

export const UPLOAD_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  mp4: "video/mp4",
};

export const UPLOAD_NAME_RE = /^[0-9a-f-]{36}\.(jpg|jpeg|png|webp|gif|mp4)$/;

// Files are split into parts so that large ones stay below MySQL's max_allowed_packet
const PART_BYTES = 256 * 1024;

export async function saveUpload(name: string, data: Buffer) {
  // Created on first use, so a live database needs no manual migration
  await execute(
    `CREATE TABLE IF NOT EXISTS upload_parts (
      name VARCHAR(60) NOT NULL,
      part SMALLINT UNSIGNED NOT NULL,
      data MEDIUMBLOB NOT NULL,
      PRIMARY KEY (name, part)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`
  );
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    for (let part = 0; part * PART_BYTES < data.length; part++) {
      await conn.query("INSERT INTO upload_parts (name, part, data) VALUES (?, ?, ?)", [
        name,
        part,
        data.subarray(part * PART_BYTES, (part + 1) * PART_BYTES),
      ]);
    }
    await conn.commit();
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    conn.release();
  }
}

export async function readUpload(name: string): Promise<Buffer | null> {
  try {
    const parts = await query<{ data: Buffer }>("SELECT data FROM upload_parts WHERE name = ? ORDER BY part", [name]);
    if (parts.length) return Buffer.concat(parts.map((p) => p.data));
  } catch (e) {
    // The table does not exist until the first upload
    if ((e as { code?: string }).code !== "ER_NO_SUCH_TABLE") throw e;
  }
  // Files uploaded before the move to the database
  return readFile(path.join(process.cwd(), "uploads", name)).catch(() => null);
}
