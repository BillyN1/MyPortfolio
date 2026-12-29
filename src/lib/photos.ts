import type { ImageMetadata } from 'astro';
import { readFileSync } from 'node:fs';
import { JSON_SCHEMA, loadAll } from 'js-yaml';
import { z } from 'astro/zod';

const caption = z.object({
  title: z.string().default(''),
  alt: z.string().default(''),
  place: z.string().default(''),
  date: z.coerce.string().default(''),
  camera: z.string().default(''),
  film: z.string().default(''),
  order: z.number().default(1000),
  featured: z.boolean().default(false),
});

const captions = z
  .record(z.string(), caption)
  // loadAll, because the file is only comments until the first caption is written.
  .parse(loadAll(readFileSync('src/data/photos.yaml', 'utf8'), { schema: JSON_SCHEMA })[0] ?? {});

export type Photo = z.infer<typeof caption> & { file: string; image: ImageMetadata; details: string };

type Files = Record<string, { default: ImageMetadata }>;

function collect(files: Files, fallbackAlt: string): Photo[] {
  return Object.entries(files)
    .map(([path, module]) => {
      const file = path.split('/').pop()!;
      const info = caption.parse(captions[file] ?? {});
      if (!info.alt && !info.title) console.warn(`[photos] ${file} has no alt text in src/data/photos.yaml.`);
      return {
        ...info,
        file,
        image: module.default,
        alt: info.alt || info.title || fallbackAlt,
        details: [info.place, info.date, info.camera, info.film].filter(Boolean).join(', '),
      };
    })
    .sort((a, b) => a.order - b.order || a.file.localeCompare(b.file));
}

export const film = collect(
  import.meta.glob('../photos/film/*.{jpg,jpeg,png,webp,avif}', { eager: true }) as Files,
  'Film photograph',
);
export const life = collect(
  import.meta.glob('../photos/life/*.{jpg,jpeg,png,webp,avif}', { eager: true }) as Files,
  'Photograph',
);

/** Pictures for the home page: the featured ones, or the first six. */
export const featured = (film.some((p) => p.featured) ? film.filter((p) => p.featured) : film).slice(0, 6);
