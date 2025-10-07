import { writeFileSchema } from "../validators.js";
import { mkdir, writeFile, access } from "fs/promises";
import { constants } from "fs";
import { resolve, join, dirname } from "path";

export async function writeFileSafe(input: unknown) {
  const parsed = writeFileSchema.parse(input);
  const root = resolve(process.env.WRITE_ROOT || "./runtime_out");
  const dest = resolve(join(root, parsed.relativePath));
  if (!dest.startsWith(root)) throw new Error("path traversal blocked");
  await mkdir(dirname(dest), { recursive: true });
  if (!parsed.overwrite) {
    try { await access(dest, constants.F_OK); throw new Error("file exists"); } catch {}
  }
  await writeFile(dest, parsed.content, "utf8");
  return { ok: true, path: dest };
}
