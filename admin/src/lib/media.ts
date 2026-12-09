import { unlink } from "node:fs/promises";
import path from "node:path";

/** Uploaded files live in admin/uploads; imported site files are read from the website's /public. */
export const UPLOAD_DIR = path.join(process.cwd(), "uploads");
export const SITE_PUBLIC_DIR = path.join(process.cwd(), "..", "public");

export const MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

/** Resolves a /media/u|s/... URL path to a file on disk, or null if it escapes its root. */
export function resolveMedia(segments: string[]): string | null {
  const [root, ...rest] = segments;
  const base = root === "u" ? UPLOAD_DIR : root === "s" ? SITE_PUBLIC_DIR : null;
  if (!base || rest.length === 0) return null;
  const full = path.resolve(base, ...rest);
  return full.startsWith(base + path.sep) ? full : null;
}

export const safeName = (n: string) =>
  n
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(-80) || "file";

/** Deletes an uploaded file from disk. Imported site files (media/s) are never touched. */
export async function removeFile(mediaPath: string) {
  const m = /^\/media\/u\/([^/]+)\/([^/]+)$/.exec(mediaPath);
  if (m) await unlink(path.join(UPLOAD_DIR, m[1], m[2])).catch(() => {});
}
