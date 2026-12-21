# Drawio

A drawing tool that runs in the browser. Draw with seven brushes in any
colour, on layers, add shapes and text, use guides and a pinned reference
picture, undo and redo, and download the drawing as a PNG picture.

There's no account, no server and nothing to sign in to. The drawing is
kept in your browser (IndexedDB) between visits, and Download saves it to
your computer as `drawio-YYYY-MM-DD.png`.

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

**As a website.** Upload `dist/` to any static host (GitHub Pages, Netlify,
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
