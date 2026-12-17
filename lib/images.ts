import fs from "fs";
import path from "path";

const IMAGE_FILE = /\.(jpe?g|png|webp|avif|gif)$/i;

/**
 * Reads /public/images/<folder>/ and returns every image in it,
 * sorted by name (1, 2, 3 ... 10). Drop photos in, no code change needed.
 */
export function getImages(folder: string): string[] {
  const dir = path.join(process.cwd(), "public", "images", folder);
  try {
    return fs
      .readdirSync(dir)
      .filter((file) => IMAGE_FILE.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
      .map((file) => `/images/${folder}/${encodeURIComponent(file)}`);
  } catch {
    return []; // folder missing or empty
  }
}
