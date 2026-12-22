/**
 * Pre-builds resized WebP copies of every image in public/images and public/assets into
 * public/_img/<width>/<original path>.webp. src/lib/image-loader.ts points next/image at them,
 * so the site does not depend on Vercel's metered image optimizer.
 * Results are cached in .next/cache, which Vercel keeps between builds.
 */
import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, readdir, rename, rm, stat } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

import { IMAGE_WIDTHS } from "../src/lib/image-widths.mjs";

const SETTINGS = { quality: 78, effort: 2 };
const OUT = "public/_img";
const CACHE = ".next/cache/site-images";

sharp.concurrency(1);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(png|jpe?g|webp)$/i.test(entry.name)) yield full;
  }
}

const files = [];
for (const dir of ["public/images", "public/assets"]) for await (const file of walk(dir)) files.push(file);

await rm(OUT, { recursive: true, force: true });
await mkdir(CACHE, { recursive: true });

let generated = 0;
async function processFile(file, id) {
  const input = await readFile(file);
  const hash = createHash("sha256").update(JSON.stringify(SETTINGS)).update(input).digest("hex").slice(0, 32);
  for (const width of IMAGE_WIDTHS) {
    const cached = path.join(CACHE, `${hash}-${width}.webp`);
    if (!(await stat(cached).catch(() => null))?.size) {
      await sharp(input).rotate().resize({ width, withoutEnlargement: true }).webp(SETTINGS).toFile(`${cached}.${id}.tmp`);
      // Rename so an identical image handled by another worker never sees a partial file.
      await rename(`${cached}.${id}.tmp`, cached);
      generated += 1;
    }
    const target = path.join(OUT, String(width), `${path.relative("public", file)}.webp`);
    await mkdir(path.dirname(target), { recursive: true });
    await copyFile(cached, target);
  }
}

const started = Date.now();
const queue = [...files];
await Promise.all(Array.from({ length: Math.max(2, os.availableParallelism()) }, async (_, id) => {
  for (let file = queue.pop(); file; file = queue.pop()) await processFile(file, id);
}));
console.log(`Site images: ${files.length} sources, ${generated} generated, ${Math.round((Date.now() - started) / 1000)}s`);
