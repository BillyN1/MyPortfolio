// Prepares pictures for the site: `npm run photos -- film` or `npm run photos -- life`.
// Takes full-size files from photos-inbox/, fixes rotation, shrinks them to 2400 px on
// the long side, and drops all metadata, including the GPS position phones record.
import { mkdir, readdir, stat } from 'node:fs/promises';
import { extname, basename, join } from 'node:path';
import sharp from 'sharp';

const inbox = 'photos-inbox';
const target = process.argv[2] ?? 'film';
if (!['film', 'life'].includes(target)) {
  console.error('Usage: npm run photos -- film|life');
  process.exit(1);
}

await mkdir(inbox, { recursive: true });
const files = (await readdir(inbox)).filter((f) => /\.(jpe?g|png|tiff?|webp|avif)$/i.test(f));
if (!files.length) console.log(`Put pictures in ${inbox}/ first (JPEG, PNG, TIFF, WebP or AVIF).`);

for (const file of files) {
  const slug = basename(file, extname(file)).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
  const out = join('src/photos', target, `${slug || 'photo'}.jpg`);
  if (await stat(out).catch(() => null)) {
    console.log(`skipped ${file}: ${out} already exists`);
    continue;
  }
  const { width, height, size } = await sharp(join(inbox, file))
    .rotate()
    .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
    .toColorspace('srgb')
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(out);
  console.log(`${file} -> ${out} (${width}x${height}, ${Math.round(size / 1024)} KB)`);
}
