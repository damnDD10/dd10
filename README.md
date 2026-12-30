# Glow Like a Star

A static, single-page self-care and confidence guide published with GitHub Pages.

## Project structure

- `index.html` — all page content, hash-based topic views, and inline CSS.
- `confidence.png` — artwork used on the Confidence topic card.
- `favicon.svg` — browser tab icon.
- `404.html` — branded not-found page.
- `robots.txt` and `sitemap.xml` — basic search crawler files.
- `script.js` and `styles.css` — legacy files from an earlier layout; they are not loaded by the current homepage.

## Build and test

This project intentionally has no framework, package manager, build step, or backend. GitHub Pages serves the static files from the repository's publishing branch. Basic local checks can be run with:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000/` and test each topic link, browser back navigation, keyboard focus, and a narrow mobile viewport. Validate markup with an HTML validator and inspect browser developer tools for missing assets and console errors.

## Deployment

Changes pushed to `main` are published by GitHub Pages. Allow time for deployment and cache refresh after a push.
