# Runzi Ni’s portfolio

A static personal site: projects, research, coursework and film photography. Built with [Astro](https://astro.build) and TypeScript, deployed to GitHub Pages, developed with Claude Code.

## Design

The layout follows the principles of the 1976 NASA Graphics Standards Manual (NHB 1430.2): one three-column grid, type set flush left, thin rules between subjects, and one of the manual’s blues. The site opens in dark mode, and a switch in the header changes to light. Titles are set in [rxnGlyph](https://github.com/runzeni/rxnGlyph) by Runze Ni (SIL OFL 1.1), with letter widths fitted by `scripts/fit-font.py`, modelled on the date stamps of film cameras, with [Monocraft](https://github.com/IdreesInc/Monocraft) (SIL OFL 1.1) as the fallback. The site uses none of NASA’s logos and has no connection to the agency.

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
| Intro, links, research, education, activities, skills | `src/data/profile.yaml` |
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
