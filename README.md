# Runzi Ni’s portfolio

A static personal site: projects, research, coursework and film photography. Built with [Astro](https://astro.build) and TypeScript, deployed to GitHub Pages, developed with Claude Code.

The camera on the home page is a working model of a horizontal cloth shutter. Two curtains cross a 36 mm frame in 14 ms, and the delay between them is the shutter speed. At 1/60 s the frame is fully open for a moment; at 1/1000 s only a 2.6 mm slit ever is. The code is in [`src/components/Shutter.astro`](src/components/Shutter.astro).

## Run it

Needs Node.js 22.23 or newer.

```bash
npm install
npm run dev
```

`npm run build` type-checks the project and writes the finished site to `dist/`.

## Change what it says

| To change | Edit |
| --- | --- |
| Intro, links, research, courses, activities | `src/data/profile.yaml` |
| Projects | one Markdown file each in `src/content/projects/` |
| Résumé | replace `public/Runzi_Ni_Resume.pdf` |
| Photo captions | `src/data/photos.yaml` |

A project gets its own page once its file has text below the front matter. Sections with nothing in them, such as photography before the first picture, stay hidden.

## Add photographs

1. Put the originals in `photos-inbox/`, which Git ignores.
2. Run `npm run photos -- film` for film pictures, or `npm run photos -- life` for hobbies.
3. Add captions in `src/data/photos.yaml`.

The script shrinks each picture to 2400 px and removes its metadata, including any GPS position. The build then makes a WebP copy for each screen size.

## Deploy

In the repository’s settings, open Pages and set the source to GitHub Actions. After that, every push to `main` builds and publishes the site. The workflow reads the site’s address from GitHub, so the repository can be renamed freely.
