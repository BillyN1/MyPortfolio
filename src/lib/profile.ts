import { existsSync, readFileSync } from 'node:fs';
import { load } from 'js-yaml';
import { z } from 'astro/zod';

const text = z.string().nullish().transform((v) => v?.trim() ?? '');

const schema = z.object({
  name: z.string(),
  description: z.string(),
  affiliation: z.array(z.string()),
  intro: z.string(),
  email: text,
  github: text,
  linkedin: text,
  resume: text,
  lookingFor: z.object({ title: z.string(), text: z.string() }),
  research: z.array(z.object({ title: z.string(), url: text, venue: z.string(), dates: z.string(), text: z.string() })),
  study: z.array(z.object({ term: z.string(), courses: z.array(z.string()) })),
  outside: z.array(z.object({ name: z.string(), text })),
});

export const profile = schema.parse(load(readFileSync('src/data/profile.yaml', 'utf8')));

if (profile.resume && !existsSync(`public/${profile.resume}`)) {
  console.warn(`[profile] public/${profile.resume} not found, so the résumé buttons are hidden.`);
  profile.resume = '';
}
