/**
 * Converts the generated PNG photographs into self-contained SVG files
 * (the JPEG payload is embedded as a data URI).
 *
 * SVG is plain text, so the entire photographic collection can live in
 * the repository without any binary assets — every file stays reviewable
 * and cloneable over plain git.
 *
 * Usage: bun scripts/export-images.mjs
 */
import sharp from "sharp";
import { readdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";

const DIRS = ["public/images/works", "public/images/artists"];
const MAX_WIDTH = 1600;
const JPEG_QUALITY = 80;

for (const dir of DIRS) {
  const pngs = (await readdir(dir)).filter((f) => f.endsWith(".png"));

  for (const file of pngs) {
    const src = path.join(dir, file);
    const out = src.replace(/\.png$/, ".svg");

    const img = sharp(src);
    const meta = await img.metadata();

    const jpeg = await img
      .resize({ width: Math.min(meta.width ?? MAX_WIDTH, MAX_WIDTH), withoutEnlargement: true })
      .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
      .toBuffer();

    const { width, height } = await sharp(jpeg).metadata();

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><image href="data:image/jpeg;base64,${jpeg.toString("base64")}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice"/></svg>\n`;

    await writeFile(out, svg);
    await rm(src);

    console.log(
      `${path.join(path.basename(path.dirname(dir)), file)} -> ${path.basename(out)} (${Math.round(jpeg.length / 1024)} KB jpeg, ${width}x${height})`,
    );
  }
}

console.log("Done.");
