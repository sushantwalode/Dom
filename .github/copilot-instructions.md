# Copilot / Agent Instructions for this repo

## Quick summary
- This is a minimal static frontend project (HTML, CSS, JS). No package.json or bundler present.
- Primary files: `index.html`, `style.css`, `script.js`, `app.jsx` (empty), `test.js` (exports an ES module).
- Media/assets in `DOM Piano Audio/` and `Reels/` (note: directories contain spaces — can break web URLs).

## How to run (developer workflows) ✅
- Quick local test: open `index.html` in a browser.
- Recommended dev server (for proper module loading and assets):
  - Live Server extension in VS Code, or
  - `python -m http.server` (from repo root) or
  - `npx http-server .` (if Node is available)
- There are no automated tests or CI config discoverable in the repo.

## Big-picture architecture & patterns 🔧
- Static single-page project: UI defined in `index.html`, styling in `style.css`, behavior in `script.js`.
- `test.js` is an ES module (`export default skills`) — if you want to import it from other files, use ES modules or a bundler.
- `app.jsx` exists but is empty; a commented React CDN snippet in `index.html` indicates prior experiments with React (not currently active).

## Notable, actionable findings (fixes & gotchas) ⚠️
- Broken RemixIcon URL in `index.html`:
  - Current: `<link href="https://cdn.jsdelivr.net/npm/remixicon@4.7.0/font s/remixicon.css" rel="stylesheet"/>`
  - Fix: remove the stray space (`fonts/remixicon.css`).
- `script.js` is currently empty and is included without `type="module"`; to import ES modules (like `test.js`) either:
  - Use `<script type="module" src="script.js"></script>` and `import skills from './test.js'`, or
  - Add a bundler (esbuild/webpack/rollup) and build step.
- Directory names with spaces (e.g., `DOM Piano Audio/`) may create broken URLs in the browser—use hyphens or underscores for new folders.

## Examples (copy-paste) 💡
- Importing `test.js` from `script.js` (if you switch to modules):

  ```js
  // in index.html: <script type="module" src="script.js"></script>
  // in script.js
  import skills from './test.js';
  console.log(skills);
  ```

- Quick RemixIcon fix (in `index.html`):
  ```html
  <link href="https://cdn.jsdelivr.net/npm/remixicon@4.7.0/fonts/remixicon.css" rel="stylesheet"/>
  ```

## Conventions & suggestions for contributors 🌟
- Prefer ES modules for new JS files and include them via `type="module"` in `index.html` unless introducing a bundler.
- Avoid spaces in directory and file names for web assets.
- Keep styles in `style.css` (current project is small; a CSS preprocessor is not present).
- If you add React/JSX, add a bundler and a `package.json` with build/test scripts.

## Where to look (search hints) 🔎
- Search for `remixicon` to find the broken CDN link.
- Check `test.js` to see an example ES module (`export default skills`) that demonstrates module syntax.
- Media folders: `DOM Piano Audio/`, `Reels/` for asset usage patterns.

---

If you'd like, I can also:
- Add a short `README.md` with the `Run` steps, or
- Open a PR that fixes the RemixIcon link and converts `script.js` to a module with a small example import from `test.js`.

Please review and tell me any unclear or missing parts so I can iterate.