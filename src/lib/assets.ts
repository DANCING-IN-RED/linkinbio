import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Build-time check (server only): true for remote URLs, or for local paths
 * that exist in /public. Lets the page skip assets that haven't been added yet.
 */
export function assetExists(src: string) {
  if (!src.startsWith("/")) return true;
  return existsSync(join(process.cwd(), "public", src));
}
