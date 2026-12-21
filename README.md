# Drawio

A drawing tool that runs in the browser. Draw with seven brushes in any
colour, on layers, add shapes and text, use guides and a pinned reference
picture, undo and redo, and download the drawing as a PNG picture.

There's no account, no server and nothing to sign in to. The drawing is
kept in your browser (IndexedDB) between visits, and Download saves it to
your computer as `drawio-YYYY-MM-DD.png`.

<p align="center">
  <a href="https://naimelhas.github.io/drawio/"><img src="docs/try-drawio-banner.svg" alt="Try Drawio in your browser: open the live demo" width="100%"></a>
</p>

![A drawing of a palm tree, dunes, birds and a sun in Drawio, with the tool panel on the right and the brushes below the frame](docs/screenshots/drawing.png)

## Features

### Seven brushes

Pencils, a paintbrush, a fineliner, a fountain pen, a marker and an eraser sit
under the frame. Each one has its own size, colour, opacity and steady-line
settings, and can draw thicker when you press harder on a pen or touchscreen.

![The brush settings panel for the fineliner: size, colour, opacity, steady line and pressure](docs/screenshots/brush-settings.png)

### Shapes

Click a shape, or drag it onto the frame: circle, square, triangle, half
circle, rectangle, pentagon and hexagon, cut as if from paper. Click a shape
on the frame to change its colours and outline.

![The shapes panel with seven paper shapes](docs/screenshots/shapes.png)

### Text

Type in the panel or straight on the frame, then drag the text to move it or
its corner to resize it. Pick from lettering and plain fonts, a size, a weight
and a colour. Each text sits on its own layer.

![A purple "Your text" title in the Bangers font, with the text panel open](docs/screenshots/text.png)

### Guides and a reference picture

Turn on the rule of thirds, a safe frame, a perspective grid with vanishing
points you can move, or mirrored drawing. Pin a reference picture beside the
frame to draw from.

![The guides panel with rule of thirds, safe frame, perspective grid and image reference turned on](docs/screenshots/guides.png)

### Layers

Add, hide, lock and delete layers from the Layers panel, and undo or redo any
step.

![A two-point perspective grid with a pinned reference sketch and the Layers panel open](docs/screenshots/perspective-and-reference.png)

## Run it

You need [Node.js](https://nodejs.org) 20.19 or later (or 22.12 and later).

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Build it

```bash
npm run build     # type-checks, then writes the site to dist/
npm run preview   # serves dist/ to try the build
npm test          # runs the tests
```

`dist/` is a plain static site: HTML, JavaScript and CSS, with no server
needed.

## Publish it

**On GitHub.** Create an empty repository, then from this folder:

```bash
git init
git add .
git commit -m "Drawio"
git branch -M main
git remote add origin https://github.com/<you>/drawio.git
git push -u origin main
```

`node_modules/` and `dist/` are left out by `.gitignore`.

**As a website.** The workflow in `.github/workflows/pages.yml` builds the
site and puts it on GitHub Pages each time `main` changes. Turn it on once in
the repository's Settings > Pages, with Source set to GitHub Actions. Or upload `dist/` to any static host (GitHub Pages, Netlify,
Cloudflare Pages, Vercel…). Built for a sub-folder, such as GitHub Pages'
`https://<you>.github.io/drawio/`, give the folder when building:

```bash
npm run build -- --base=/drawio/
```

## Good to know

- **One drawing per browser.** Each change replaces the one kept. Clearing
  the browser's site data clears it; download what you want to keep.
- **The text fonts** come from Google Fonts (linked in `index.html`). Without
  a connection, text falls back to the system font.
- **Look and colours** are CSS variables in `src/index.css` (the block at the
  end sets the neutral palette). Texts are written with
  [react-i18next](https://react.i18next.com) and their English defaults, so
  they can be translated.

## Where it came from

Drawio started as a copy of the drawing screen of a screenwriting app's
storyboard. The two are separate now and don't share code, so changes to one
don't reach the other. Some component names (`PzazButton`, `PzazSlider`…)
still carry the original app's prefix.

## Licence

MIT, see [LICENSE](LICENSE).
