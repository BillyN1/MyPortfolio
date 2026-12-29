import { defineConfig } from 'astro/config';

// The deploy workflow sets SITE_ORIGIN and BASE_PATH from the repository's own
// Pages address, so renaming the repository needs no change here.
export default defineConfig({
  site: process.env.SITE_ORIGIN || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
