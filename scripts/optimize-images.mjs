// Pre-generates responsive WebP files for next/image (static export has no image server).
// assets/images/<name>.jpg  ->  public/img/<name>-<width>.webp for every width next/image can request.
// Widths must match `deviceSizes` + `imageSizes` in next.config.ts.
import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

export const WIDTHS = [384, 640, 828, 1200, 1920];
const SRC = 'assets/images';
const OUT = 'public/img';

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));

let made = 0;
for (const file of files) {
  const name = path.parse(file).name;
  const input = path.join(SRC, file);
  const srcMtime = (await stat(input)).mtimeMs;
  const { width: srcWidth } = await sharp(input).metadata();

  for (const w of WIDTHS) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    const existing = await stat(out).catch(() => null);
    if (existing && existing.mtimeMs >= srcMtime) continue;
    // Never upscale: wider requests get the source size under the same name.
    await sharp(input)
      .resize({ width: Math.min(w, srcWidth), withoutEnlargement: true })
      .webp({ quality: 72, effort: 5 })
      .toFile(out);
    made++;
  }
}
console.log(`optimize-images: ${files.length} sources, ${made} files written to ${OUT}`);
