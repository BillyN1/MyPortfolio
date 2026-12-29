# Runzi Ni’s portfolio

A personal site in plain HTML, CSS and JavaScript: no framework, no packages and no build step. Developed with Claude Code.

Live at [billyn1.github.io/MyPortfolio](https://billyn1.github.io/MyPortfolio/).

## Look at it on your computer

Open `index.html` through a small local server, so that links to folders work:

```bash
python3 -m http.server
```

Then go to <http://localhost:8000>.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Home page |
| `projects/`, `research/`, `activities/`, `photography/`, `contact/` | One `index.html` for each page |
| `css/style.css` | All styles, with both colour modes at the top |
| `js/site.js` | Dark and light switch |
| `js/photos.js` | The list of photographs |
| `js/gallery.js` | Lays the photographs out in even rows and opens the large view |
| `tools/` | Helper scripts, not published |

The header and the closing block are repeated in every page. When the menu, the email address or the closing text changes, change it in all of them.

## Add photographs

```bash
python3 -m pip install Pillow
```

```bash
python3 tools/add-photos.py film path/to/pictures/*.jpg
```

The script shrinks the pictures and removes their metadata, including any GPS position. Paste the lines it prints into `js/photos.js` and fill in the captions. Use `life` in place of `film` for the pictures on the Activities page. The Photos link appears in the menu once there is a film picture.

## Design

The layout follows the principles of the 1976 NASA Graphics Standards Manual (NHB 1430.2): one three-column grid, type set flush left, thin rules between subjects, and one of NASA’s blues. The site uses none of NASA’s logos and has no connection to the agency.

Titles are set in [rxnGlyph](https://github.com/runzeni/rxnGlyph) by Runze Ni, modelled on the date stamps of film cameras, with letter widths fitted by `tools/fit-font.py`. The fallback is [Monocraft](https://github.com/IdreesInc/Monocraft) by Idrees Hassan. Both are under the SIL OFL 1.1, with the licenses in `fonts/`.

## Deploy

Every push to `main` publishes the files as they are, through GitHub Pages.
