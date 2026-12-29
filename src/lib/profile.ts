import { existsSync, readFileSync } from 'node:fs';
import { load } from 'js-yaml';
import { z } from 'astro/zod';

const text = z.string().nullish().transform((v) => v?.trim() ?? '');

const labelled = z.object({ label: z.string(), text: z.string() });

const schema = z.object({
  name: z.string(),
  affiliation: z.array(z.string()),
  intro: z.array(z.string()),
  description: z.string(),
  email: text,
  github: text,
  linkedin: text,
  resume: text,
  lookingFor: z.object({ title: z.string(), text: z.string() }),
  research: z.array(z.object({ title: z.string(), url: text, role: z.string(), dates: z.string(), points: z.array(z.string()) })),
  education: z.array(z.object({ name: z.string(), details: z.array(z.string()), lists: z.array(labelled) })),
  activities: z.array(z.object({ name: z.string(), dates: z.string(), points: z.array(z.string()) })),
  skills: z.array(labelled),
});

export const profile = schema.parse(load(readFileSync('src/data/profile.yaml', 'utf8')));

if (profile.resume && !existsSync(`public/${profile.resume}`)) {
  console.warn(`[profile] public/${profile.resume} not found, so the résumé buttons are hidden.`);
  profile.resume = '';
}
