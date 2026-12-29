import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      summary: z.string(),
      context: z.string(),
      dates: z.string(),
      builtWith: z.string(),
      part: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
      images: z.array(z.object({ src: image(), alt: z.string(), phone: z.boolean().default(false) })).default([]),
    }),
});

export const collections = { projects };
